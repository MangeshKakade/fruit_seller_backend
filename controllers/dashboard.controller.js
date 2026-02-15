const model = require('../modules/dashboard.model');

exports.getDashboard = async (req, res) => {
  try {
    const { customerId } = req.query;

    const result = await model.getDashboard(customerId);

    res.json({
      success: true,
      ...result.sp_get_dashboard
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};
