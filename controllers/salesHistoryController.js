const model = require('../modules/saleHistorymodel');

exports.salesHistory = async (req, res) => {
  try {
    const customerId = req.params.customerId;

    const data = await model.getSalesHistory(customerId);

    res.json({ success: true, data });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
};
