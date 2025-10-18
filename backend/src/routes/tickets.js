import { Router } from 'express';
import { query } from '../db.js';

export const router = Router();

router.get('/', async (req, res) => {
  const page = Number(req.query.page || 1);
  const pageSize = Number(req.query.pageSize || 10);
  const offset = (page - 1) * pageSize;
  const { rows } = await query(
    `SELECT t.*, u.name AS user_name
     FROM tickets t
     LEFT JOIN users u ON u.id=t.user_id
     ORDER BY t.created_at DESC
     LIMIT $1 OFFSET $2`,
    [pageSize, offset]
  );
  const count = await query('SELECT COUNT(*)::int AS count FROM tickets', []);
  res.json({ data: rows, page, pageSize, total: count.rows[0].count });
});

router.post('/', async (req, res) => {
  const { userId, issue } = req.body || {};
  if (!userId || !issue) return res.status(400).json({ message: 'Missing required fields' });
  const { rows } = await query(
    'INSERT INTO tickets (user_id, issue, status) VALUES ($1,$2,$3) RETURNING *',
    [userId, issue, 'OPEN']
  );
  res.status(201).json(rows[0]);
});

router.put('/:id', async (req, res) => {
  const { status } = req.body || {};
  const { rows } = await query('UPDATE tickets SET status=$1 WHERE id=$2 RETURNING *', [status, req.params.id]);
  if (!rows[0]) return res.status(404).json({ message: 'Not found' });
  res.json(rows[0]);
});

router.delete('/:id', async (req, res) => {
  await query('DELETE FROM tickets WHERE id=$1', [req.params.id]);
  res.status(204).end();
});


