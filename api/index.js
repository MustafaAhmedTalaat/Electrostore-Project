const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

// تحديد مسار ملفات البيانات (نسبة إلى موقع هذا الملف)
const productsPath = path.join(__dirname, '../backend/data/products.json');
const ordersPath = path.join(__dirname, '../backend/data/orders.json');

// التأكد من وجود ملف orders.json
if (!fs.existsSync(ordersPath)) {
  fs.writeFileSync(ordersPath, JSON.stringify([]));
}

// قراءة المنتجات
const readProducts = () => JSON.parse(fs.readFileSync(productsPath, 'utf-8'));

// كتابة الطلبات
const writeOrders = (orders) => fs.writeFileSync(ordersPath, JSON.stringify(orders, null, 2));

// API: جلب كل المنتجات
app.get('/api/products', (req, res) => {
  const products = readProducts();
  res.json(products);
});

// API: جلب منتج حسب ID
app.get('/api/products/:id', (req, res) => {
  const products = readProducts();
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (product) {
    res.json(product);
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
});

// API: حفظ طلب جديد
app.post('/api/orders', (req, res) => {
  const { customer, items, total } = req.body;
  if (!customer || !items || !total) {
    return res.status(400).json({ message: 'Missing order data' });
  }
  const orders = JSON.parse(fs.readFileSync(ordersPath, 'utf-8'));
  const newOrder = {
    id: orders.length + 1,
    customer,
    items,
    total,
    date: new Date().toISOString()
  };
  orders.push(newOrder);
  writeOrders(orders);
  res.status(201).json({ message: 'Order placed successfully', order: newOrder });
});

// تصدير التطبيق (بدون app.listen)
module.exports = app;