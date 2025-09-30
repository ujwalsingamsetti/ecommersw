# UjwalStore - Complete MERN E-commerce Platform

A modern, full-featured e-commerce platform built with the MERN stack (MongoDB, Express.js, React, Node.js) featuring advanced functionality like payment processing, inventory management, and admin dashboard.

## 🚀 Features

### Customer Features
- **User Authentication**: Registration, login, password reset, email verification
- **Product Catalog**: Advanced filtering, search, categories, and product variants
- **Shopping Cart**: Persistent cart, guest checkout, quantity management
- **Wishlist**: Save favorite products for later
- **Checkout Process**: Multiple payment options (Stripe, PayPal), address management
- **Order Management**: Order history, tracking, status updates
- **Reviews & Ratings**: Product reviews and rating system
- **Responsive Design**: Mobile-first, fully responsive interface

### Admin Features
- **Dashboard**: Sales analytics, order management, inventory tracking
- **Product Management**: CRUD operations, bulk actions, image management
- **Order Processing**: Status updates, shipping management
- **User Management**: Customer data, role management
- **Analytics**: Sales reports, customer insights
- **Content Management**: Categories, banners, static pages

### Technical Features
- **Security**: JWT authentication, input validation, rate limiting
- **Performance**: Image optimization, lazy loading, caching
- **SEO**: Meta tags, structured data, sitemap
- **Payment Integration**: Stripe and PayPal gateways
- **Email System**: Order confirmations, notifications
- **Real-time Updates**: Socket.io for live notifications

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI library
- **Redux Toolkit** - State management
- **React Router** - Navigation
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **React Hook Form** - Form handling
- **Axios** - HTTP client

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **Multer** - File uploads
- **Nodemailer** - Email service

### Payment & Services
- **Stripe** - Payment processing
- **PayPal** - Alternative payment
- **Cloudinary** - Image management
- **Socket.io** - Real-time communication

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn package manager

### 1. Clone the Repository
\`\`\`bash
git clone https://github.com/yourusername/ujwal-ecommerce.git
cd ujwal-ecommerce
\`\`\`

### 2. Backend Setup
\`\`\`bash
cd backend
npm install

# Create .env file and add your environment variables
cp .env.example .env
# Edit .env with your configuration

# Start MongoDB service
# On macOS with Homebrew:
brew services start mongodb-community

# Start the backend server
npm run dev
\`\`\`

### 3. Frontend Setup
\`\`\`bash
cd ../frontend
npm install

# Create .env file
cp .env.example .env
# Edit .env with your configuration

# Start the frontend development server
npm run dev
\`\`\`

### 4. Environment Variables

#### Backend (.env)
\`\`\`env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ujwal-ecommerce
JWT_SECRET=your-super-secret-jwt-key
FRONTEND_URL=http://localhost:3000

# Email Configuration
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password

# Cloudinary
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# Stripe
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret

# PayPal
PAYPAL_CLIENT_ID=your_paypal_client_id
PAYPAL_CLIENT_SECRET=your_paypal_client_secret
\`\`\`

#### Frontend (.env)
\`\`\`env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key
REACT_APP_PAYPAL_CLIENT_ID=your_paypal_client_id
\`\`\`

## 🚀 Deployment

### Frontend (Vercel)
1. Build the project: \`npm run build\`
2. Deploy to Vercel: \`vercel --prod\`

### Backend (Railway/Heroku)
1. Create a new app on Railway or Heroku
2. Set environment variables
3. Deploy using Git or CLI

### Database (MongoDB Atlas)
1. Create a MongoDB Atlas cluster
2. Update MONGODB_URI in environment variables
3. Whitelist your deployment IP addresses

## 📚 API Documentation

### Authentication Endpoints
- \`POST /api/auth/register\` - Register new user
- \`POST /api/auth/login\` - User login
- \`GET /api/auth/me\` - Get current user
- \`PUT /api/auth/profile\` - Update profile
- \`PUT /api/auth/change-password\` - Change password

### Product Endpoints
- \`GET /api/products\` - Get all products (with filtering)
- \`GET /api/products/:id\` - Get single product
- \`POST /api/products\` - Create product (Admin)
- \`PUT /api/products/:id\` - Update product (Admin)
- \`DELETE /api/products/:id\` - Delete product (Admin)

### Order Endpoints
- \`GET /api/orders\` - Get user orders
- \`POST /api/orders\` - Create new order
- \`GET /api/orders/:id\` - Get single order
- \`PUT /api/orders/:id\` - Update order status (Admin)

## 🎨 Design System

### Colors
- **Navy Blue**: #0A1128 (Primary)
- **Soft Blue**: #51E2F5 (Accent)
- **White**: #FFFFFF (Background)
- **Light Gray**: #F5F5F5 (Secondary Background)

### Typography
- **Font Family**: Inter
- **Headings**: 700-800 weight
- **Body**: 400-500 weight
- **Captions**: 300-400 weight

## 🧪 Testing

### Backend Testing
\`\`\`bash
cd backend
npm test
\`\`\`

### Frontend Testing
\`\`\`bash
cd frontend
npm test
\`\`\`

## 📈 Performance Optimization

### Frontend
- Code splitting with React.lazy()
- Image optimization with lazy loading
- Redux state persistence
- Memoization with React.memo()

### Backend
- Database indexing
- Query optimization
- Caching strategies
- Compression middleware

## 🔒 Security Features

- JWT token authentication
- Password hashing with bcrypt
- Input validation and sanitization
- Rate limiting
- CORS configuration
- Helmet.js security headers
- XSS protection
- MongoDB injection prevention

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: \`git checkout -b feature/new-feature\`
3. Commit changes: \`git commit -am 'Add new feature'\`
4. Push to branch: \`git push origin feature/new-feature\`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

For support, email support@ujwalecommerce.com or create an issue on GitHub.

## 🙏 Acknowledgments

- React team for the amazing framework
- MongoDB team for the database
- Stripe and PayPal for payment processing
- Cloudinary for image management
- All open-source contributors

---

**Built with ❤️ by Ujwal Singamsetti**