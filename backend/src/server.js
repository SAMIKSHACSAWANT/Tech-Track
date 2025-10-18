import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';

import { router as authRouter } from './routes/auth.js';
import { router as ordersRouter } from './routes/orders.js';
import { router as ticketsRouter } from './routes/tickets.js';
import { router as productsRouter } from './routes/products.js';
import { router as invoicesRouter } from './routes/invoices.js';
import { requireAuth } from './utils/auth.js';

const app = express();

app.use(helmet());
app.use(cors({ origin: process.env.FRONTEND_ORIGIN?.split(',') || '*', credentials: true }));
app.use(express.json());
app.use(morgan('dev'));

app.get('/api/health', (_req, res) => res.json({ ok: true, service: 'techtrack-backend' }));

app.use('/api/auth', authRouter);

app.use('/api/orders', requireAuth, ordersRouter);
app.use('/api/tickets', requireAuth, ticketsRouter);
app.use('/api/products', requireAuth, productsRouter);
app.use('/api/invoices', requireAuth, invoicesRouter);

app.use((err, _req, res, _next) => {
  // Basic error handler
  // eslint-disable-next-line no-console
  console.error(err);
  res.status(err.status || 500).json({ message: err.message || 'Internal Server Error' });
});

const port = process.env.PORT || 4000;
app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`TechTrack API listening on :${port}`);
});


