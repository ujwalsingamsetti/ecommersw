const mongoose = require('mongoose');
const Product = require('./models/Product');
const Category = require('./models/Category');
require('dotenv').config();

const addMoreProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce');
    
    // Get existing categories
    const electronics = await Category.findOne({ slug: 'electronics' });
    const clothing = await Category.findOne({ slug: 'clothing' });
    const books = await Category.findOne({ slug: 'books' });

    const newProducts = [
      // Electronics
      {
        name: 'iPhone 15 Pro',
        description: 'Latest iPhone with A17 Pro chip and titanium design',
        shortDescription: 'Premium smartphone with advanced features',
        price: 999.99,
        comparePrice: 1099.99,
        sku: 'IP15P001',
        category: electronics._id,
        brand: 'Apple',
        images: [{
          public_id: 'iphone15_1',
          url: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500',
          alt: 'iPhone 15 Pro',
          isPrimary: true
        }],
        stock: 25,
        isFeatured: true,
        isActive: true,
        ratings: { average: 4.8, count: 156 }
      },
      {
        name: 'MacBook Air M2',
        description: 'Supercharged by M2 chip for incredible performance',
        shortDescription: 'Lightweight laptop with M2 chip',
        price: 1199.99,
        comparePrice: 1299.99,
        sku: 'MBA001',
        category: electronics._id,
        brand: 'Apple',
        images: [{
          public_id: 'macbook_1',
          url: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=500',
          alt: 'MacBook Air M2',
          isPrimary: true
        }],
        stock: 15,
        isFeatured: true,
        isActive: true,
        ratings: { average: 4.7, count: 89 }
      },
      {
        name: 'Sony WH-1000XM5',
        description: 'Industry-leading noise canceling headphones',
        shortDescription: 'Premium noise-canceling headphones',
        price: 349.99,
        comparePrice: 399.99,
        sku: 'SONY001',
        category: electronics._id,
        brand: 'Sony',
        images: [{
          public_id: 'sony_headphones_1',
          url: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500',
          alt: 'Sony WH-1000XM5',
          isPrimary: true
        }],
        stock: 40,
        isActive: true,
        ratings: { average: 4.6, count: 234 }
      },
      
      // Clothing
      {
        name: 'Nike Air Max 270',
        description: 'Comfortable running shoes with Air Max technology',
        shortDescription: 'Premium running shoes',
        price: 129.99,
        comparePrice: 149.99,
        sku: 'NIKE001',
        category: clothing._id,
        brand: 'Nike',
        images: [{
          public_id: 'nike_shoes_1',
          url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
          alt: 'Nike Air Max 270',
          isPrimary: true
        }],
        variants: [
          { name: 'Size', value: '8', stock: 10, sku: 'NIKE001-8' },
          { name: 'Size', value: '9', stock: 15, sku: 'NIKE001-9' },
          { name: 'Size', value: '10', stock: 12, sku: 'NIKE001-10' }
        ],
        stock: 37,
        isFeatured: true,
        isActive: true,
        ratings: { average: 4.5, count: 178 }
      },
      {
        name: 'Levi\'s 501 Jeans',
        description: 'Classic straight-fit jeans in premium denim',
        shortDescription: 'Iconic straight-fit jeans',
        price: 79.99,
        sku: 'LEVI001',
        category: clothing._id,
        brand: 'Levi\'s',
        images: [{
          public_id: 'levis_jeans_1',
          url: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500',
          alt: 'Levi\'s 501 Jeans',
          isPrimary: true
        }],
        variants: [
          { name: 'Size', value: '30', stock: 8, sku: 'LEVI001-30' },
          { name: 'Size', value: '32', stock: 12, sku: 'LEVI001-32' },
          { name: 'Size', value: '34', stock: 10, sku: 'LEVI001-34' }
        ],
        stock: 30,
        isActive: true,
        ratings: { average: 4.3, count: 92 }
      },
      {
        name: 'Adidas Hoodie',
        description: 'Comfortable cotton hoodie with iconic 3-stripes',
        shortDescription: 'Classic cotton hoodie',
        price: 59.99,
        sku: 'ADIDAS001',
        category: clothing._id,
        brand: 'Adidas',
        images: [{
          public_id: 'adidas_hoodie_1',
          url: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500',
          alt: 'Adidas Hoodie',
          isPrimary: true
        }],
        variants: [
          { name: 'Size', value: 'S', stock: 15, sku: 'ADIDAS001-S' },
          { name: 'Size', value: 'M', stock: 20, sku: 'ADIDAS001-M' },
          { name: 'Size', value: 'L', stock: 18, sku: 'ADIDAS001-L' }
        ],
        stock: 53,
        isActive: true,
        ratings: { average: 4.4, count: 67 }
      },

      // Books
      {
        name: 'React Complete Guide',
        description: 'Comprehensive guide to React development with hooks and modern patterns',
        shortDescription: 'Master React development',
        price: 49.99,
        sku: 'REACT001',
        category: books._id,
        brand: 'TechBooks',
        images: [{
          public_id: 'react_book_1',
          url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500',
          alt: 'React Complete Guide',
          isPrimary: true
        }],
        stock: 75,
        isFeatured: true,
        isActive: true,
        ratings: { average: 4.9, count: 312 }
      },
      {
        name: 'Node.js Masterclass',
        description: 'Learn backend development with Node.js, Express, and MongoDB',
        shortDescription: 'Backend development with Node.js',
        price: 44.99,
        sku: 'NODE001',
        category: books._id,
        brand: 'TechBooks',
        images: [{
          public_id: 'nodejs_book_1',
          url: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=500',
          alt: 'Node.js Masterclass',
          isPrimary: true
        }],
        stock: 60,
        isActive: true,
        ratings: { average: 4.7, count: 198 }
      },
      {
        name: 'Python for Beginners',
        description: 'Start your programming journey with Python fundamentals',
        shortDescription: 'Learn Python programming',
        price: 34.99,
        sku: 'PYTHON001',
        category: books._id,
        brand: 'CodeAcademy',
        images: [{
          public_id: 'python_book_1',
          url: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=500',
          alt: 'Python for Beginners',
          isPrimary: true
        }],
        stock: 90,
        isActive: true,
        ratings: { average: 4.5, count: 145 }
      }
    ];

    await Product.insertMany(newProducts);
    console.log(`✅ Added ${newProducts.length} new products successfully!`);
    
    const totalProducts = await Product.countDocuments();
    console.log(`📦 Total products in database: ${totalProducts}`);
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error adding products:', error);
    process.exit(1);
  }
};

addMoreProducts();