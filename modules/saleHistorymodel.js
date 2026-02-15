const pool = require('../db');

const getSalesHistory = async (customerId) => {
  const result = await pool.query(
    'SELECT * FROM sp_get_sales_history($1)',
    [customerId]
  );
  return result.rows;
};

module.exports = { getSalesHistory };
