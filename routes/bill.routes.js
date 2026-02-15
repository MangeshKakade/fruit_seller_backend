const express = require('express');
const router = express.Router();
const c = require('../controllers/bill.controller');

router.post('/create', c.createBill);

module.exports = router;
