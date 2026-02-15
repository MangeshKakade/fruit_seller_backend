const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres',
  host: '127.0.0.1',
  database: 'fruit_seller_pos',
  password: 'Mangesh',
  port: 5433, // change to 5432 if needed
});

pool.connect()
  .then(() => {
    console.log("✅ Database Connected Successfully");
    process.exit();
  })
  .catch(err => {
    console.error("❌ DB Connection Error:", err.message);
    process.exit();
  });
