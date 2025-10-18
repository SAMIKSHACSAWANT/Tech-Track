import { Router } from 'express';
import { query } from '../db.js';

export const router = Router();

router.get('/', async (_req, res) => {
  const { rows } = await query(
    `SELECT i.*, o.id AS order_id, o.type AS order_type
     FROM invoices i LEFT JOIN orders o ON o.id=i.order_id
     ORDER BY i.created_at DESC`,
    []
  );
  res.json(rows);
});

router.post('/', async (req, res) => {
  const { orderId, status } = req.body || {};
  if (!orderId) return res.status(400).json({ message: 'orderId required' });
  const { rows } = await query('INSERT INTO invoices (order_id, status) VALUES ($1,$2) RETURNING *', [orderId, status || 'PENDING']);
  res.status(201).json(rows[0]);
});

router.put('/:id', async (req, res) => {
  const { status } = req.body || {};
  const { rows } = await query('UPDATE invoices SET status=$1 WHERE id=$2 RETURNING *', [status, req.params.id]);
  if (!rows[0]) return res.status(404).json({ message: 'Not found' });
  res.json(rows[0]);
});

router.delete('/:id', async (req, res) => {
  await query('DELETE FROM invoices WHERE id=$1', [req.params.id]);
  res.status(204).end();
});


