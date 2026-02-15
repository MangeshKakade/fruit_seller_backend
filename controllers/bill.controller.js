const model = require('../modules/bill.model');

exports.createBill = async (req, res) => {
  try {
    await model.createBill(req.body);
    res.json({ success: true, message: "Bill Saved Successfully" });
  } catch (e) {
    res.status(400).json({ success: false, message: e.message });
  }
};
