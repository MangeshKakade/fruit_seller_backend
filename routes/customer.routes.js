const express = require('express');
const router = express.Router();
const c = require('../controllers/customer.controller');

router.post('/add', c.createCustomer);
router.get('/list', c.fetchCustomers);
router.post('/update', c.editCustomer);
router.post('/delete/:id', c.removeCustomer);


module.exports = router;
