const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

// Ulanishni tekshirish
pool.query('SELECT NOW()')
  .then(() => console.log('Supabase bazasiga ulanish muvaffaqiyatli ✅'))
  .catch((err) => console.error('Supabase ulanish xatosi:', err.message));

module.exports = pool;