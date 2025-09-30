const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config();

const updateProductImages = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce');
    
    const products = await Product.find();
    
    const imageUrls = [
      // Electronics
      'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500', // iPhone
      'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500', // Samsung
      'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=500', // MacBook
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500', // Headphones
      'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=500', // Watch
      'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500', // iPad
      'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=500', // Phone 2
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500', // Phone 3
      'https://images.unsplash.com/photo-1580910051074-3eb694886505?w=500', // Phone 4
      'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=500', // Phone 5
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500', // Laptop 2
      'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=500', // Laptop 3
      'https://images.unsplash.com/photo-1484788984921-03950022c9ef?w=500', // Laptop 4
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500', // Laptop 5
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500', // Headphones 2
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500', // Headphones 3
      'https://images.unsplash.com/photo-1545127398-14699f92334b?w=500', // Headphones 4
      'https://images.unsplash.com/photo-1577174881658-0f30ed549adc?w=500', // Headphones 5
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500', // Watch 2
      'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=500', // Watch 3
      
      // Clothing
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500', // T-shirt
      'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500', // Jeans
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500', // Shoes
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500', // Hoodie
      'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=500', // T-shirt 2
      'https://images.unsplash.com/photo-1571945153237-4929e783af4a?w=500', // T-shirt 3
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500', // T-shirt 4
      'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=500', // T-shirt 5
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500', // Jeans 2
      'https://images.unsplash.com/photo-1475178626620-a4d074967452?w=500', // Jeans 3
      'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=500', // Jeans 4
      'https://images.unsplash.com/photo-1565084888279-aca607ecce0c?w=500', // Shoes 2
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500', // Shoes 3
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=500', // Shoes 4
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500', // Shoes 5
      
      // Books
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500', // Book
      'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=500', // Book 2
      'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=500', // Book 3
      'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=500', // Book 4
      'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=500', // Book 5
      'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=500', // Book 6
      'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=500', // Book 7
      'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=500', // Book 8
    ];
    
    for (let i = 0; i < products.length; i++) {
      const product = products[i];
      const imageIndex = i % imageUrls.length;
      
      await Product.findByIdAndUpdate(product._id, {
        images: [{
          public_id: `product_${i + 1}`,
          url: imageUrls[imageIndex],
          alt: product.name,
          isPrimary: true
        }]
      });
    }
    
    console.log(`✅ Updated ${products.length} products with unique images!`);
    process.exit(0);
  } catch (error) {
    console.error('❌ Error updating images:', error);
    process.exit(1);
  }
};

updateProductImages();