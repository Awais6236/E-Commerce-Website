# 🚀 QUICK START GUIDE

## ⚡ Already Running!

Your MobileShop E-Commerce website is **ALREADY RUNNING**! 🎉

### 🌐 Access Your Website
- **Frontend:** http://localhost:3000
- **Admin Dashboard:** http://localhost:3000/admin
- **Backend API:** http://localhost:5000

### 👤 Login as Admin
```
Email: admin@mobileshop.com
Password: admin123
```

---

## 📝 Quick Actions

### View the Website
Open your browser and go to: **http://localhost:3000**

### Access Admin Dashboard
1. Go to http://localhost:3000/login
2. Login with admin credentials
3. Navigate to http://localhost:3000/admin

### Add a New Product
1. Login as admin
2. Go to Admin Dashboard
3. Click "Add Product" button
4. Fill in the form
5. Click "Create Product"

### Edit a Product
1. In Admin Dashboard
2. Click the edit icon (pencil) on any product
3. Modify the details
4. Click "Update Product"

---

## 🛑 Stop the Servers

If you need to stop the servers:
1. Go to the terminal where they're running
2. Press `Ctrl + C`

---

## 🔄 Restart the Servers

If you stopped the servers and want to restart:

### Option 1: Start Everything Together
```bash
cd "d:\E-Commerce Website"
npm run dev
```

### Option 2: Start Separately

**Backend Server:**
```bash
cd "d:\E-Commerce Website"
npm run server
```

**Frontend Server (in new terminal):**
```bash
cd "d:\E-Commerce Website\client"
npm run dev
```

---

## 📊 Database Management

### View Sample Data
- 12 Products already added
- 1 Admin user (admin@mobileshop.com)
- 1 Regular user (john@example.com)

### Reset Database
To reseed the database with fresh sample data:
```bash
cd "d:\E-Commerce Website"
node server/seed.js
```

---

## 🎯 What You Can Do Now

### As a Customer:
- ✅ Browse products
- ✅ View product details
- ✅ Add to cart
- ✅ Register/Login
- ✅ Place orders

### As an Admin:
- ✅ Add new products
- ✅ Edit existing products
- ✅ Delete products
- ✅ Search products
- ✅ Manage inventory
- ✅ Mark products as featured/bestseller

---

## 📱 Mobile Accessories Categories

Your shop includes:
- 📱 Phone Cases
- 🔌 Chargers & Cables
- 🎧 Headphones & Earbuds
- 🛡️ Screen Protectors
- 🔋 Power Banks
- 🚗 Car Holders
- 📦 And more!

---

## 💡 Tips

1. **Development Mode:** Both servers auto-reload on file changes
2. **API Testing:** Use http://localhost:5000/api/products to see API response
3. **Check Logs:** Watch the terminals for any errors
4. **MongoDB:** Make sure MongoDB is running on your system

---

## ❓ Troubleshooting

### Server Not Starting?
```bash
# Reinstall dependencies
npm install
cd client
npm install
cd ..
```

### MongoDB Error?
- Ensure MongoDB is running
- Or update `.env` with MongoDB Atlas URI

### Port Already in Use?
- Change PORT in `.env` for backend
- Change port in `client/vite.config.js` for frontend

---

## 📚 Documentation

For detailed documentation, see:
- `README.md` - Full setup guide
- `PROJECT_SUMMARY.md` - Complete feature list

---

**🎉 Enjoy your modern e-commerce website!**

Open http://localhost:3000 and start exploring! 🛍️
