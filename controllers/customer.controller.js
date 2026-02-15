const model = require('../modules/customer.model');

exports.createCustomer = async (req, res) => {
  try {
    // 1️⃣ Insert customer and get id
    const customerId = await model.addCustomer(req.body);

    // 2️⃣ Insert user with that id
    await model.addUser(req.body, customerId);

    res.json({ success: true, message: 'Customer & User Created' });
  } catch (e) {
    res.status(400).json({ success: false, message: e.message });
  }
};

exports.fetchCustomers = async (req, res) => {
  try {
    const data = await model.getCustomers();
    res.json({ success: true, data });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
};


exports.editCustomer = async (req, res) => {
  try {
    await model.updateCustomer(req.body);
    res.json({ success: true, message: 'Updated successfully' });
  } catch (e) {
    res.status(400).json({ success: false, message: e.message });
  }
};


exports.removeCustomer = async (req, res) => {
  try {
    await model.deleteCustomer(req.params.id);
    res.json({ success: true, message: 'Deleted successfully' });
  } catch (e) {
    res.status(400).json({ success: false, message: e.message });
  }
};



