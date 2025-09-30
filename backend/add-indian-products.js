const mongoose = require('mongoose');
const Product = require('./models/Product');
const Category = require('./models/Category');
require('dotenv').config();

const addIndianProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce');
    
    // Clear existing products and update with Indian prices
    await Product.deleteMany({});
    
    // Get categories
    const electronics = await Category.findOne({ slug: 'electronics' });
    const clothing = await Category.findOne({ slug: 'clothing' });
    const books = await Category.findOne({ slug: 'books' });

    const indianProducts = [
      // Electronics
      {
        name: 'iPhone 15 Pro',
        description: 'Latest iPhone with A17 Pro chip and titanium design. Premium smartphone with advanced camera system.',
        shortDescription: 'Premium smartphone with advanced features',
        price: 134900,
        comparePrice: 149900,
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
        ratings: { average: 4.8, count: 156 },
        isOnSale: true
      },
      {
        name: 'Samsung Galaxy S24 Ultra',
        description: 'Flagship Android phone with S Pen and incredible camera capabilities',
        shortDescription: 'Premium Android smartphone',
        price: 124999,
        comparePrice: 139999,
        sku: 'SAM001',
        category: electronics._id,
        brand: 'Samsung',
        images: [{
          public_id: 'samsung_s24_1',
          url: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500',
          alt: 'Samsung Galaxy S24 Ultra',
          isPrimary: true
        }],
        stock: 30,
        isFeatured: true,
        isActive: true,
        ratings: { average: 4.7, count: 89 }
      },
      {
        name: 'MacBook Air M2',
        description: 'Supercharged by M2 chip for incredible performance and all-day battery life',
        shortDescription: 'Lightweight laptop with M2 chip',
        price: 114900,
        comparePrice: 124900,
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
        description: 'Industry-leading noise canceling headphones with premium sound quality',
        shortDescription: 'Premium noise-canceling headphones',
        price: 29990,
        comparePrice: 34990,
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
      {
        name: 'iPad Pro 12.9"',
        description: 'Most advanced iPad with M2 chip and Liquid Retina XDR display',
        shortDescription: 'Professional tablet with M2 chip',
        price: 112900,
        sku: 'IPAD001',
        category: electronics._id,
        brand: 'Apple',
        images: [{
          public_id: 'ipad_pro_1',
          url: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500',
          alt: 'iPad Pro 12.9"',
          isPrimary: true
        }],
        stock: 20,
        isActive: true,
        ratings: { average: 4.8, count: 67 }
      },
      
      // Clothing
      {
        name: 'Nike Air Max 270',
        description: 'Comfortable running shoes with Air Max technology and modern design',
        shortDescription: 'Premium running shoes',
        price: 12995,
        comparePrice: 14995,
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
        description: 'Classic straight-fit jeans in premium denim with timeless style',
        shortDescription: 'Iconic straight-fit jeans',
        price: 4999,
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
        description: 'Comfortable cotton hoodie with iconic 3-stripes design',
        shortDescription: 'Classic cotton hoodie',
        price: 3999,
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
      {
        name: 'Puma T-Shirt',
        description: 'Premium cotton t-shirt with modern fit and breathable fabric',
        shortDescription: 'Premium cotton t-shirt',
        price: 1499,
        comparePrice: 1999,
        sku: 'PUMA001',
        category: clothing._id,
        brand: 'Puma',
        images: [{
          public_id: 'puma_tshirt_1',
          url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500',
          alt: 'Puma T-Shirt',
          isPrimary: true
        }],
        variants: [
          { name: 'Size', value: 'S', stock: 25, sku: 'PUMA001-S' },
          { name: 'Size', value: 'M', stock: 30, sku: 'PUMA001-M' },
          { name: 'Size', value: 'L', stock: 20, sku: 'PUMA001-L' }
        ],
        stock: 75,
        isOnSale: true,
        isActive: true,
        ratings: { average: 4.2, count: 45 }
      },

      // Books
      {
        name: 'React Complete Guide',
        description: 'Comprehensive guide to React development with hooks, context, and modern patterns',
        shortDescription: 'Master React development',
        price: 2499,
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
        description: 'Learn backend development with Node.js, Express, MongoDB and modern practices',
        shortDescription: 'Backend development with Node.js',
        price: 2299,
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
        name: 'Python for Data Science',
        description: 'Complete guide to Python programming for data science and machine learning',
        shortDescription: 'Learn Python for data science',
        price: 1999,
        sku: 'PYTHON001',
        category: books._id,
        brand: 'DataBooks',
        images: [{
          public_id: 'python_book_1',
          url: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=500',
          alt: 'Python for Data Science',
          isPrimary: true
        }],
        stock: 90,
        isActive: true,
        ratings: { average: 4.5, count: 145 }
      },
      {
        name: 'JavaScript ES6+ Guide',
        description: 'Modern JavaScript programming with ES6+ features and best practices',
        shortDescription: 'Modern JavaScript programming',
        price: 1799,
        sku: 'JS001',
        category: books._id,
        brand: 'WebBooks',
        images: [{
          public_id: 'js_book_1',
          url: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=500',
          alt: 'JavaScript ES6+ Guide',
          isPrimary: true
        }],
        stock: 80,
        isActive: true,
        ratings: { average: 4.6, count: 89 }
      }
    ];

    await Product.insertMany(indianProducts);
    console.log(`✅ Added ${indianProducts.length} Indian products successfully!`);
    
    const totalProducts = await Product.countDocuments();
    console.log(`📦 Total products in database: ${totalProducts}`);
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error adding Indian products:', error);
    process.exit(1);
  }
};

addIndianProducts();