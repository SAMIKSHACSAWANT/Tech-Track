import { Router } from 'express';
import { signToken, verifyUserCredentials } from '../utils/auth.js';

export const router = Router();

router.post('/login', async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) return res.status(400).json({ message: 'Email and password required' });
  const user = await verifyUserCredentials(email, password);
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });
  const token = signToken(user);
  return res.json({ token, user });
});

router.get('/me', (req, res) => {
  // Typically protected; for simplicity, the frontend can keep user in local storage
  return res.status(200).json({ ok: true });
});


