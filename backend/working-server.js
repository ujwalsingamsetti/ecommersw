const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Product = require('./models/Product');
const Category = require('./models/Category');
require('dotenv').config();

const app = express();

// Enable CORS for all origins
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce')
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.error('❌ MongoDB error:', err));

// Test route
app.get('/api/test', (req, res) => {
  res.json({ message: 'API is working!' });
});

// Get all products with filters
app.get('/api/products', async (req, res) => {
  try {
    console.log('📦 Fetching products...', req.query);
    
    const { category, minPrice, maxPrice, sort, brand, isOnSale, isFeatured, limit, search } = req.query;
    
    let query = { isActive: true };
    
    // Apply search
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { brand: { $regex: search, $options: 'i' } }
      ];
    }
    
    // Apply filters
    if (category) query.category = category;
    if (brand) query.brand = brand;
    if (isOnSale === 'true') query.isOnSale = true;
    if (isFeatured === 'true') query.isFeatured = true;
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }
    
    let productQuery = Product.find(query).populate('category');
    
    // Apply sorting
    if (sort) {
      productQuery = productQuery.sort(sort);
    }
    
    // Apply limit
    if (limit) {
      productQuery = productQuery.limit(Number(limit));
    }
    
    const products = await productQuery;
    console.log(`Found ${products.length} products`);
    
    res.json({ 
      success: true,
      products: products,
      count: products.length 
    });
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
});

// Get single product
app.get('/api/products/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate('category');
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    res.json({ success: true, product });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get all categories
app.get('/api/categories', async (req, res) => {
  try {
    console.log('📂 Fetching categories...');
    const categories = await Category.find({ isActive: true });
    console.log(`Found ${categories.length} categories`);
    res.json({ 
      success: true,
      categories: categories,
      count: categories.length 
    });
  } catch (error) {
    console.error('Error fetching categories:', error);
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
});

// Auth endpoints
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const user = {
      _id: Date.now().toString(),
      name,
      email,
      role: 'user'
    };
    res.status(201).json({
      success: true,
      user,
      token: 'demo-token-' + Date.now()
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = {
      _id: Date.now().toString(),
      name: email.split('@')[0],
      email,
      role: email === 'admin@ujwal.com' ? 'admin' : 'user'
    };
    res.json({
      success: true,
      user,
      token: 'demo-token-' + Date.now()
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

const PORT = 5002;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📡 API endpoints:`);
  console.log(`   - GET http://localhost:${PORT}/api/products`);
  console.log(`   - GET http://localhost:${PORT}/api/categories`);
});