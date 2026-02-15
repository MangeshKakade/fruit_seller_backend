// controllers/login.controller.js
const loginModel = require('../modules/login.model');

const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = await loginModel.loginUser(username, password);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid username or password',
      });
    }

    res.json({
      success: true,
      message: 'Login successful',
      data: user,
    });
  } catch (error) {
    console.error('Login Error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
    });
  }
};

module.exports = {
  login,
};
