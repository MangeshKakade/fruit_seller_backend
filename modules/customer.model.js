const pool = require('../db');

const addCustomer = async (data) => {
  const { name, username, address, mobile, password } = data;

  await pool.query(
    'SELECT sp_add_customer($1,$2,$3,$4,$5)',
    [name, username, address, mobile, password]
  );
};

const getCustomers = async () => {
  const result = await pool.query(
    'SELECT * FROM sp_get_customers_full()'
  );
  return result.rows;
};

const updateCustomer = async (data) => {
  const { id, name, username, address, mobile, password } = data;

  await pool.query(
    'SELECT sp_update_customer_full($1,$2,$3,$4,$5,$6)',
    [Number(id), name, username, address, mobile, password]
  );
};

const deleteCustomer = async (id) => {
  await pool.query(
    'SELECT sp_delete_customer($1)',
    [Number(id)]
  );
};

module.exports = {
  addCustomer,
  getCustomers,
  updateCustomer,
  deleteCustomer
};
