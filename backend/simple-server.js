const express = require('express');
const mongoose = require('mongoose');
const Product = require('./models/Product');
const Category = require('./models/Category');

const app = express();

// Simple CORS
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  if (req.method === 'OPTIONS') {
    res.sendStatus(200);
  } else {
    next();
  }
});

app.use(express.json());

// MongoDB connection
mongoose.connect('mongodb://localhost:27017/ecommerce')
.then(() => console.log('MongoDB connected'))
.catch(err => console.error('MongoDB connection error:', err));

// Simple routes
app.get('/api/products', async (req, res) => {
  try {
    const products = await Product.find({ isActive: true }).populate('category');
    res.json({ products });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.get('/api/categories', async (req, res) => {
  try {
    const categories = await Category.find({ isActive: true });
    res.json({ categories });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

const PORT = 5001;
app.listen(PORT, () => {
  console.log(`Simple server running on port ${PORT}`);
});