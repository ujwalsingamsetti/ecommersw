# 🚀 Quick Fix - Start Your E-commerce Platform

## ✅ Port Issue Fixed
- Changed backend to port 5002
- Updated frontend to connect to port 5002

## 🔥 Start Commands

**Terminal 1 (Backend):**
```bash
cd backend
node working-server.js
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm run dev
```

## 🎯 What You Should See

**Backend Terminal:**
```
✅ MongoDB connected
🚀 Server running on http://localhost:5002
📡 API endpoints:
   - GET http://localhost:5002/api/products
   - GET http://localhost:5002/api/categories
```

**Frontend Browser:**
- Visit http://localhost:3000
- Click "Products" 
- You should see all 12 products!

## 🔧 If Still No Products

1. **Check MongoDB is running:**
   ```bash
   brew services start mongodb-community
   ```

2. **Test API directly:**
   ```bash
   curl http://localhost:5002/api/products
   ```

3. **Restart both servers** if needed

Your products should now display! 🛍️