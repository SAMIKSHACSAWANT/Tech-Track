import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { query } from '../db.js';

async function run() {
  const passwordHash = await bcrypt.hash('password123', 10);
  await query(
    `INSERT INTO users (name, email, password_hash)
     VALUES ($1,$2,$3)
     ON CONFLICT (email) DO NOTHING`,
    ['Demo User', 'demo@techtrack.com', passwordHash]
  );

  // Seed some products
  const products = [
    ['MacBook Pro 13', 'iGen GB SSD, Mac', 120.0, 'https://tracking.example/macbook'],
    ['Windows Laptop 15', 'iGen GB SSD, Windows', 90.0, 'https://tracking.example/windows'],
    ['Android Phone', '64GB, Android', 30.0, 'https://tracking.example/android'],
    ['iOS Phone', '128GB, iOS', 40.0, 'https://tracking.example/ios']
  ];
  for (const [name, specification, rent, track] of products) {
    await query(
      `INSERT INTO products (name, specification, monthly_rent, track_url)
       VALUES ($1,$2,$3,$4)
       ON CONFLICT DO NOTHING`,
      [name, specification, rent, track]
    );
  }
}

run()
  .then(() => {
    // eslint-disable-next-line no-console
    console.log('Seed completed');
    process.exit(0);
  })
  .catch((e) => {
    // eslint-disable-next-line no-console
    console.error(e);
    process.exit(1);
  });


