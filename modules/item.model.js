const pool = require('../db');

const addItem = async (name, price, image) => {
  const result = await pool.query(
    'SELECT * FROM sp_add_item($1,$2,$3)',
    [name, price, image]
  );
  return result.rows[0];
};

const getItems = async () => {
  const result = await pool.query('SELECT * FROM sp_get_items()');
  return result.rows;
};

const updateItem = async (id, name, price, image) => {
  await pool.query(
    'SELECT * FROM sp_update_item($1,$2,$3,$4)',
    [id, name, price, image]
  );
};

const deleteItem = async (id) => {
  await pool.query(
    'SELECT * FROM sp_delete_item($1)',
    [id]
  );
};

module.exports = { addItem, getItems, updateItem, deleteItem };

