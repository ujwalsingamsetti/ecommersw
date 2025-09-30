# 🚀 How to Start Your E-commerce Platform

## Step 1: Start Backend Server

Open Terminal 1 and run:
```bash
cd backend
node working-server.js
```

You should see:
```
✅ MongoDB connected
🚀 Server running on http://localhost:5001
📡 API endpoints:
   - GET http://localhost:5001/api/products
   - GET http://localhost:5001/api/categories
```

## Step 2: Start Frontend

Open Terminal 2 and run:
```bash
cd frontend
npm run dev
```

You should see:
```
Local:   http://localhost:3000/
```

## Step 3: Test the Connection

1. Visit http://localhost:3000
2. Click on "Products" in the navigation
3. You should now see all 12 products!

## Troubleshooting

If products still don't show:

1. **Check MongoDB is running:**
   ```bash
   brew services start mongodb-community
   ```

2. **Test API directly:**
   ```bash
   curl http://localhost:5001/api/products
   ```

3. **Check browser console** for any errors

## Quick Commands

```bash
# Terminal 1 - Backend
cd backend && node working-server.js

# Terminal 2 - Frontend  
cd frontend && npm run dev
```

Your e-commerce platform should now display all products! 🎉