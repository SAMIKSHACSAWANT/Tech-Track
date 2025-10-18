import { Router } from 'express';
import { query } from '../db.js';

export const router = Router();

router.get('/', async (req, res) => {
  const page = Number(req.query.page || 1);
  const pageSize = Number(req.query.pageSize || 10);
  const offset = (page - 1) * pageSize;
  const { rows } = await query(
    `SELECT o.*, u.name AS user_name, p.name AS product_name, p.track_url AS track_url
     FROM orders o
     LEFT JOIN users u ON u.id=o.user_id
     LEFT JOIN products p ON p.id=o.product_id
     ORDER BY o.created_at DESC
     LIMIT $1 OFFSET $2`,
    [pageSize, offset]
  );
  const count = await query('SELECT COUNT(*)::int AS count FROM orders', []);
  res.json({ data: rows, page, pageSize, total: count.rows[0].count });
});

router.post('/', async (req, res) => {
  const { userId, productId, type } = req.body || {};
  if (!userId || !productId || !type) return res.status(400).json({ message: 'Missing required fields' });
  const { rows } = await query(
    'INSERT INTO orders (user_id, product_id, type) VALUES ($1,$2,$3) RETURNING *',
    [userId, productId, type]
  );
  res.status(201).json(rows[0]);
});

router.get('/:id', async (req, res) => {
  const { rows } = await query('SELECT * FROM orders WHERE id=$1', [req.params.id]);
  if (!rows[0]) return res.status(404).json({ message: 'Not found' });
  res.json(rows[0]);
});

router.put('/:id', async (req, res) => {
  const { status } = req.body || {};
  const { rows } = await query('UPDATE orders SET status=$1 WHERE id=$2 RETURNING *', [status, req.params.id]);
  if (!rows[0]) return res.status(404).json({ message: 'Not found' });
  res.json(rows[0]);
});

router.delete('/:id', async (req, res) => {
  await query('DELETE FROM orders WHERE id=$1', [req.params.id]);
  res.status(204).end();
});


