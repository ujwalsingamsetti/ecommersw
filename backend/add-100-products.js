const mongoose = require('mongoose');
const Product = require('./models/Product');
const Category = require('./models/Category');
require('dotenv').config();

const add100Products = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce');
    
    // Get categories
    const electronics = await Category.findOne({ slug: 'electronics' });
    const clothing = await Category.findOne({ slug: 'clothing' });
    const books = await Category.findOne({ slug: 'books' });

    const products = [
      // Electronics (40 products)
      ...Array.from({ length: 10 }, (_, i) => ({
        name: `Smartphone ${i + 1}`,
        description: `High-performance smartphone with advanced features and long battery life`,
        shortDescription: `Premium smartphone model ${i + 1}`,
        price: Math.floor(Math.random() * 100000) + 15000,
        comparePrice: Math.floor(Math.random() * 120000) + 20000,
        sku: `PHONE${String(i + 1).padStart(3, '0')}`,
        category: electronics._id,
        brand: ['Apple', 'Samsung', 'OnePlus', 'Xiaomi', 'Realme'][Math.floor(Math.random() * 5)],
        images: [{
          public_id: `phone_${i + 1}`,
          url: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500',
          alt: `Smartphone ${i + 1}`,
          isPrimary: true
        }],
        stock: Math.floor(Math.random() * 50) + 10,
        isFeatured: Math.random() > 0.7,
        isOnSale: Math.random() > 0.6,
        isActive: true,
        ratings: { average: Math.random() * 2 + 3, count: Math.floor(Math.random() * 200) + 10 }
      })),
      
      ...Array.from({ length: 10 }, (_, i) => ({
        name: `Laptop ${i + 1}`,
        description: `Powerful laptop for work and gaming with latest processor`,
        shortDescription: `High-performance laptop ${i + 1}`,
        price: Math.floor(Math.random() * 150000) + 40000,
        comparePrice: Math.floor(Math.random() * 180000) + 50000,
        sku: `LAP${String(i + 1).padStart(3, '0')}`,
        category: electronics._id,
        brand: ['Apple', 'Dell', 'HP', 'Lenovo', 'Asus'][Math.floor(Math.random() * 5)],
        images: [{
          public_id: `laptop_${i + 1}`,
          url: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=500',
          alt: `Laptop ${i + 1}`,
          isPrimary: true
        }],
        stock: Math.floor(Math.random() * 30) + 5,
        isFeatured: Math.random() > 0.8,
        isActive: true,
        ratings: { average: Math.random() * 2 + 3, count: Math.floor(Math.random() * 150) + 5 }
      })),

      ...Array.from({ length: 10 }, (_, i) => ({
        name: `Headphones ${i + 1}`,
        description: `Premium audio headphones with noise cancellation`,
        shortDescription: `Quality headphones ${i + 1}`,
        price: Math.floor(Math.random() * 25000) + 2000,
        comparePrice: Math.floor(Math.random() * 30000) + 3000,
        sku: `HEAD${String(i + 1).padStart(3, '0')}`,
        category: electronics._id,
        brand: ['Sony', 'Bose', 'JBL', 'Sennheiser', 'Audio-Technica'][Math.floor(Math.random() * 5)],
        images: [{
          public_id: `headphones_${i + 1}`,
          url: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500',
          alt: `Headphones ${i + 1}`,
          isPrimary: true
        }],
        stock: Math.floor(Math.random() * 40) + 10,
        isOnSale: Math.random() > 0.7,
        isActive: true,
        ratings: { average: Math.random() * 2 + 3, count: Math.floor(Math.random() * 100) + 5 }
      })),

      ...Array.from({ length: 10 }, (_, i) => ({
        name: `Smart Watch ${i + 1}`,
        description: `Advanced smartwatch with health monitoring and fitness tracking`,
        shortDescription: `Smart fitness watch ${i + 1}`,
        price: Math.floor(Math.random() * 40000) + 8000,
        sku: `WATCH${String(i + 1).padStart(3, '0')}`,
        category: electronics._id,
        brand: ['Apple', 'Samsung', 'Fitbit', 'Garmin', 'Amazfit'][Math.floor(Math.random() * 5)],
        images: [{
          public_id: `watch_${i + 1}`,
          url: 'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=500',
          alt: `Smart Watch ${i + 1}`,
          isPrimary: true
        }],
        stock: Math.floor(Math.random() * 35) + 8,
        isFeatured: Math.random() > 0.75,
        isActive: true,
        ratings: { average: Math.random() * 2 + 3, count: Math.floor(Math.random() * 80) + 3 }
      })),

      // Clothing (40 products)
      ...Array.from({ length: 15 }, (_, i) => ({
        name: `T-Shirt ${i + 1}`,
        description: `Comfortable cotton t-shirt with modern fit and breathable fabric`,
        shortDescription: `Premium cotton t-shirt ${i + 1}`,
        price: Math.floor(Math.random() * 2000) + 500,
        comparePrice: Math.floor(Math.random() * 2500) + 800,
        sku: `TSHIRT${String(i + 1).padStart(3, '0')}`,
        category: clothing._id,
        brand: ['Nike', 'Adidas', 'Puma', 'H&M', 'Zara'][Math.floor(Math.random() * 5)],
        images: [{
          public_id: `tshirt_${i + 1}`,
          url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500',
          alt: `T-Shirt ${i + 1}`,
          isPrimary: true
        }],
        variants: [
          { name: 'Size', value: 'S', stock: Math.floor(Math.random() * 15) + 5, sku: `TSHIRT${String(i + 1).padStart(3, '0')}-S` },
          { name: 'Size', value: 'M', stock: Math.floor(Math.random() * 20) + 10, sku: `TSHIRT${String(i + 1).padStart(3, '0')}-M` },
          { name: 'Size', value: 'L', stock: Math.floor(Math.random() * 15) + 8, sku: `TSHIRT${String(i + 1).padStart(3, '0')}-L` }
        ],
        stock: Math.floor(Math.random() * 50) + 20,
        isOnSale: Math.random() > 0.6,
        isActive: true,
        ratings: { average: Math.random() * 2 + 3, count: Math.floor(Math.random() * 60) + 5 }
      })),

      ...Array.from({ length: 10 }, (_, i) => ({
        name: `Jeans ${i + 1}`,
        description: `Premium denim jeans with comfortable fit and durable material`,
        shortDescription: `Stylish denim jeans ${i + 1}`,
        price: Math.floor(Math.random() * 4000) + 2000,
        sku: `JEANS${String(i + 1).padStart(3, '0')}`,
        category: clothing._id,
        brand: ['Levi\'s', 'Wrangler', 'Lee', 'Diesel', 'Pepe'][Math.floor(Math.random() * 5)],
        images: [{
          public_id: `jeans_${i + 1}`,
          url: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500',
          alt: `Jeans ${i + 1}`,
          isPrimary: true
        }],
        variants: [
          { name: 'Size', value: '30', stock: Math.floor(Math.random() * 10) + 3, sku: `JEANS${String(i + 1).padStart(3, '0')}-30` },
          { name: 'Size', value: '32', stock: Math.floor(Math.random() * 15) + 5, sku: `JEANS${String(i + 1).padStart(3, '0')}-32` },
          { name: 'Size', value: '34', stock: Math.floor(Math.random() * 12) + 4, sku: `JEANS${String(i + 1).padStart(3, '0')}-34` }
        ],
        stock: Math.floor(Math.random() * 40) + 15,
        isActive: true,
        ratings: { average: Math.random() * 2 + 3, count: Math.floor(Math.random() * 40) + 3 }
      })),

      ...Array.from({ length: 15 }, (_, i) => ({
        name: `Shoes ${i + 1}`,
        description: `Comfortable and stylish shoes for everyday wear`,
        shortDescription: `Quality footwear ${i + 1}`,
        price: Math.floor(Math.random() * 8000) + 3000,
        comparePrice: Math.floor(Math.random() * 10000) + 4000,
        sku: `SHOES${String(i + 1).padStart(3, '0')}`,
        category: clothing._id,
        brand: ['Nike', 'Adidas', 'Puma', 'Reebok', 'New Balance'][Math.floor(Math.random() * 5)],
        images: [{
          public_id: `shoes_${i + 1}`,
          url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
          alt: `Shoes ${i + 1}`,
          isPrimary: true
        }],
        variants: [
          { name: 'Size', value: '8', stock: Math.floor(Math.random() * 8) + 2, sku: `SHOES${String(i + 1).padStart(3, '0')}-8` },
          { name: 'Size', value: '9', stock: Math.floor(Math.random() * 12) + 4, sku: `SHOES${String(i + 1).padStart(3, '0')}-9` },
          { name: 'Size', value: '10', stock: Math.floor(Math.random() * 10) + 3, sku: `SHOES${String(i + 1).padStart(3, '0')}-10` }
        ],
        stock: Math.floor(Math.random() * 30) + 10,
        isFeatured: Math.random() > 0.8,
        isOnSale: Math.random() > 0.7,
        isActive: true,
        ratings: { average: Math.random() * 2 + 3, count: Math.floor(Math.random() * 70) + 5 }
      })),

      // Books (20 products)
      ...Array.from({ length: 20 }, (_, i) => ({
        name: `Programming Book ${i + 1}`,
        description: `Comprehensive guide to modern programming concepts and best practices`,
        shortDescription: `Learn programming ${i + 1}`,
        price: Math.floor(Math.random() * 3000) + 1000,
        sku: `BOOK${String(i + 1).padStart(3, '0')}`,
        category: books._id,
        brand: ['TechBooks', 'CodeAcademy', 'WebBooks', 'DataBooks', 'DevPress'][Math.floor(Math.random() * 5)],
        images: [{
          public_id: `book_${i + 1}`,
          url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500',
          alt: `Programming Book ${i + 1}`,
          isPrimary: true
        }],
        stock: Math.floor(Math.random() * 100) + 20,
        isFeatured: Math.random() > 0.85,
        isActive: true,
        ratings: { average: Math.random() * 2 + 3, count: Math.floor(Math.random() * 150) + 10 }
      }))
    ];

    await Product.insertMany(products);
    console.log(`✅ Added ${products.length} products successfully!`);
    
    const totalProducts = await Product.countDocuments();
    console.log(`📦 Total products in database: ${totalProducts}`);
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error adding products:', error);
    process.exit(1);
  }
};

add100Products();