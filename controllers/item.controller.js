const ItemModel = require('../modules/item.model');
const fs = require('fs');          // ✅ ADD
const path = require('path');      // ✅ ADD

exports.createItem = async (req, res) => {
  try {
    const { name, price } = req.body;
    

    const imagePath = req.file
      ? `http://${req.headers.host}/uploads/items/${req.file.filename}`
      : null;

    const data = await ItemModel.addItem(name, price, imagePath);

    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getItems = async (req, res) => {
  try {
    const data = await ItemModel.getItems();
    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.updateItem = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, price, oldImage } = req.body;

    const numericPrice = Number(price);
    let imagePath = oldImage;

    if (req.file) {
      imagePath = `http://${req.headers.host}/uploads/items/${req.file.filename}`;

      if (oldImage) {
        const filename = path.basename(oldImage);
        const fullPath = path.join(__dirname, '..', 'uploads', 'items', filename);

        if (fs.existsSync(fullPath)) {
          fs.unlinkSync(fullPath);
        }
      }
    }

    await ItemModel.updateItem(id, name, numericPrice, imagePath);

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};



exports.deleteItem = async (req, res) => {
  try {
    const { id } = req.params;
    const { image } = req.body;

    // delete image file
    if (image) {
      const imgPath = image.split('/uploads/')[1];
      fs.unlinkSync(path.join('uploads', imgPath));
    }

    await ItemModel.deleteItem(id);

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
