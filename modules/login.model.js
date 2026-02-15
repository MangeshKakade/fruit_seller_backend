// models/login.model.js
const pool = require('../db');

const loginUser = async (username, password) => {
  const query = 'SELECT * FROM sp_login_user($1, $2)';
  const values = [username, password];

  const result = await pool.query(query, values);
  return result.rows[0];
};

module.exports = {
  loginUser,
};
