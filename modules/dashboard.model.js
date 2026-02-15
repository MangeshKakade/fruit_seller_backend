const pool = require('../db');

const getDashboard = async (customerId) => {

  const result = await pool.query(
    `SELECT * FROM sp_get_dashboard($1)`,
    [customerId]
  );

  return result.rows[0]; // SP should return JSON
};

module.exports = { getDashboard };
