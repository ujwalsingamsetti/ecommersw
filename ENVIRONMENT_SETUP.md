# 🔧 Environment Variables Setup Guide

## 📍 Where to Add Environment Variables

### **Backend Environment Variables**
**File Location**: `/backend/.env`

```env
# Server Configuration
NODE_ENV=development
PORT=5000
FRONTEND_URL=http://localhost:3000

# Database - REQUIRED
MONGODB_URI=mongodb://localhost:27017/ujwal-ecommerce
# For MongoDB Atlas: mongodb+srv://username:password@cluster.mongodb.net/dbname

# JWT Secret - REQUIRED (Generate a strong secret)
JWT_SECRET=your-super-secret-jwt-key-here-make-it-long-and-complex

# Email Configuration (Optional - for order confirmations)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password

# Cloudinary (Optional - for image uploads)
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# Stripe (Optional - for payments)
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret

# PayPal (Optional - for payments)
PAYPAL_CLIENT_ID=your_paypal_client_id
PAYPAL_CLIENT_SECRET=your_paypal_client_secret
```

### **Frontend Environment Variables**
**File Location**: `/frontend/.env`

```env
# API Configuration
VITE_API_URL=http://localhost:5000/api

# Stripe (Optional - for payments)
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key

# PayPal (Optional - for payments)
VITE_PAYPAL_CLIENT_ID=your_paypal_client_id
```

## 🚀 Quick Setup Steps

### **1. Minimum Required Setup (To Run Locally)**
```bash
# Backend .env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ujwal-ecommerce
JWT_SECRET=my-super-secret-jwt-key-12345

# Frontend .env
VITE_API_URL=http://localhost:5000/api
```

### **2. Start Your Application**
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend  
cd frontend
npm run dev
```

## 🔑 How to Get API Keys

### **MongoDB Atlas (Free Database)**
1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create free account
3. Create cluster
4. Get connection string
5. Replace `MONGODB_URI` in backend `.env`

### **Stripe (Payment Processing)**
1. Go to [Stripe Dashboard](https://dashboard.stripe.com)
2. Create account
3. Get API keys from Developers > API keys
4. Use test keys for development

### **PayPal (Alternative Payment)**
1. Go to [PayPal Developer](https://developer.paypal.com)
2. Create app
3. Get Client ID and Secret
4. Use sandbox for development

### **Cloudinary (Image Storage)**
1. Go to [Cloudinary](https://cloudinary.com)
2. Create free account
3. Get cloud name, API key, and secret from dashboard

### **Gmail (Email Service)**
1. Enable 2-factor authentication on Gmail
2. Generate app password
3. Use app password in `EMAIL_PASS`

## ✅ Current Status

**Your database now has 12 products:**
- 3 Electronics (iPhone, MacBook, Sony Headphones)
- 3 Clothing (Nike Shoes, Levi's Jeans, Adidas Hoodie)  
- 3 Books (React, Node.js, Python guides)
- 3 Original sample products

## 🎯 Production Deployment

### **Environment Variables for Production:**

**Backend (Railway/Heroku):**
- Set all environment variables in platform dashboard
- Use production MongoDB Atlas URI
- Use production Stripe keys
- Set `NODE_ENV=production`

**Frontend (Vercel/Netlify):**
- Set `VITE_API_URL` to your backend URL
- Use production Stripe publishable key

## 🔒 Security Notes

- **Never commit `.env` files to Git**
- **Use strong JWT secrets in production**
- **Use environment-specific API keys**
- **Enable HTTPS in production**

Your e-commerce platform is now ready with sample products! 🚀