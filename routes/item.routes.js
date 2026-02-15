const express = require('express');
const router = express.Router();
const controller = require('../controllers/item.controller');
const upload = require('../middlewares/upload');

router.post('/add', upload.single('image'), controller.createItem);
router.get('/list', controller.getItems);
router.put('/update/:id', upload.single('image'), controller.updateItem);
router.delete('/delete/:id', controller.deleteItem);


module.exports = router;
