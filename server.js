require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const loginRoutes = require('./routes/login.routes');
const customerRoutes = require('./routes/customer.routes');
const itemRoutes = require('./routes/item.routes');
const billRoutes = require('./routes/bill.routes');
const salesHistoryRoutes = require('./routes/sales_history_routes');
const dashboardRoutes = require('./routes/dashboard.routes');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use('/api', loginRoutes);
app.use('/api/customers', customerRoutes);
app.use('/api/items', itemRoutes);
app.use('/api/bill', billRoutes);
app.use('/api/sales-history', salesHistoryRoutes);
app.use('/api/dashboard', dashboardRoutes);

app.get('/', (req, res) => {
  res.json({
    success: true,
    message: "Fruit Seller POS API is running 🚀"
  });
});


app.use((err, req, res, next) => {
  console.error("🔥 Server Error:", err.message);
  res.status(500).json({
    success: false,
    message: "Internal Server Error"
  });
});


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});

