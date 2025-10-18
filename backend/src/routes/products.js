import { Router } from 'express';
import { query } from '../db.js';

export const router = Router();

router.get('/', async (_req, res) => {
  const { rows } = await query('SELECT * FROM products ORDER BY created_at DESC', []);
  res.json(rows);
});

router.post('/', async (req, res) => {
  const { name, specification, monthly_rent, track_url } = req.body || {};
  if (!name || !specification || monthly_rent == null) return res.status(400).json({ message: 'Missing required fields' });
  const { rows } = await query(
    'INSERT INTO products (name, specification, monthly_rent, track_url) VALUES ($1,$2,$3,$4) RETURNING *',
    [name, specification, monthly_rent, track_url || null]
  );
  res.status(201).json(rows[0]);
});

router.put('/:id', async (req, res) => {
  const { name, specification, monthly_rent, track_url } = req.body || {};
  const { rows } = await query(
    'UPDATE products SET name=$1, specification=$2, monthly_rent=$3, track_url=$4 WHERE id=$5 RETURNING *',
    [name, specification, monthly_rent, track_url, req.params.id]
  );
  if (!rows[0]) return res.status(404).json({ message: 'Not found' });
  res.json(rows[0]);
});

router.delete('/:id', async (req, res) => {
  await query('DELETE FROM products WHERE id=$1', [req.params.id]);
  res.status(204).end();
});


