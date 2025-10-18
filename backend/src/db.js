import 'dotenv/config';
import pkg from 'pg';
const { Pool } = pkg;

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

export async function query(text, params) {
  const start = Date.now();
  const result = await pool.query(text, params);
  const duration = Date.now() - start;
  // eslint-disable-next-line no-console
  console.log('executed query', { text, duration, rows: result.rowCount });
  return result;
}

export async function getClient() {
  return await pool.connect();
}


