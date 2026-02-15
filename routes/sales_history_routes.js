const express = require('express');
const router = express.Router();
const controller = require('../controllers/salesHistoryController');

router.get('/:customerId', controller.salesHistory);

module.exports = router;
