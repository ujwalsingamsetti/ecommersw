const mongoose = require('mongoose');
const Product = require('./models/Product');
const Category = require('./models/Category');
require('dotenv').config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce');
    
    // Clear existing data
    await Product.deleteMany({});
    await Category.deleteMany({});
    
    // Create categories
    const categories = await Category.insertMany([
      {
        name: 'Electronics',
        slug: 'electronics',
        description: 'Latest electronic gadgets and devices',
        isActive: true,
        sortOrder: 1
      },
      {
        name: 'Clothing',
        slug: 'clothing',
        description: 'Fashion and apparel for all',
        isActive: true,
        sortOrder: 2
      },
      {
        name: 'Books',
        slug: 'books',
        description: 'Books and educational materials',
        isActive: true,
        sortOrder: 3
      }
    ]);

    // Create sample products
    const products = await Product.insertMany([
      {
        name: 'Wireless Headphones',
        description: 'High-quality wireless headphones with noise cancellation',
        shortDescription: 'Premium wireless headphones',
        price: 199.99,
        comparePrice: 249.99,
        sku: 'WH001',
        category: categories[0]._id,
        brand: 'TechBrand',
        images: [{
          public_id: 'headphones_1',
          url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
          alt: 'Wireless Headphones',
          isPrimary: true
        }],
        stock: 50,
        isFeatured: true,
        isActive: true,
        ratings: { average: 4.5, count: 25 }
      },
      {
        name: 'Cotton T-Shirt',
        description: 'Comfortable 100% cotton t-shirt in various colors',
        shortDescription: 'Premium cotton t-shirt',
        price: 29.99,
        sku: 'TS001',
        category: categories[1]._id,
        brand: 'FashionCo',
        images: [{
          public_id: 'tshirt_1',
          url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500',
          alt: 'Cotton T-Shirt',
          isPrimary: true
        }],
        variants: [
          { name: 'Size', value: 'Small', stock: 20, sku: 'TS001-S' },
          { name: 'Size', value: 'Medium', stock: 30, sku: 'TS001-M' },
          { name: 'Size', value: 'Large', stock: 25, sku: 'TS001-L' }
        ],
        stock: 75,
        isFeatured: true,
        isActive: true,
        ratings: { average: 4.2, count: 18 }
      },
      {
        name: 'JavaScript Guide',
        description: 'Complete guide to modern JavaScript programming',
        shortDescription: 'Learn JavaScript programming',
        price: 39.99,
        sku: 'BK001',
        category: categories[2]._id,
        brand: 'TechBooks',
        images: [{
          public_id: 'book_1',
          url: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=500',
          alt: 'JavaScript Guide Book',
          isPrimary: true
        }],
        stock: 100,
        isActive: true,
        ratings: { average: 4.8, count: 42 }
      }
    ]);

    console.log('Sample data seeded successfully!');
    console.log(`Created ${categories.length} categories and ${products.length} products`);
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();