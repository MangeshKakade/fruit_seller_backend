const pool = require('../db');

const createBill = async (data) => {
  const {
    billNo,
    customerId,
    subTotal,
    discount,
    gst,
    grandTotal,
    paymentMode,
    items
  } = data;

  await pool.query(
    `SELECT sp_create_bill_full($1,$2,$3,$4,$5,$6,$7,$8)`,
    [
      billNo,
      Number(customerId),
      subTotal,
      discount,
      gst,
      grandTotal,
      paymentMode,
      JSON.stringify(items)
    ]
  );
};

module.exports = { createBill };
