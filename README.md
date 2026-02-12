# 📱 MobileShop - Premium E-Commerce Website

A modern, full-stack MERN e-commerce application for mobile accessories with an integrated admin dashboard.

## ✨ Features

### Customer Features
- 🎨 **Modern & Animated UI** - Beautiful design with smooth animations and transitions
- 🛍️ **Product Catalog** - Browse extensive collection of mobile accessories
- 🔍 **Search & Filter** - Find products by category, brand, or search query
- 🛒 **Shopping Cart** - Add products to cart with quantity management
- 👤 **User Authentication** - Secure login and registration
- ⭐ **Product Ratings** - View ratings and reviews
- 💳 **Checkout Process** - Complete order placement

### Admin Dashboard Features
- ➕ **Add Products** - Create new product listings
- ✏️ **Edit Products** - Update existing product information
- 🗑️ **Delete Products** - Remove products from inventory
- 📊 **Product Management** - Full CRUD operations
- 🔎 **Search Products** - Quick product lookup
- 📈 **Inventory Tracking** - Monitor stock levels
- 🏷️ **Featured & Bestsellers** - Mark products for promotion

## 🚀 Technology Stack

### Frontend
- **React 18** - Modern UI library
- **Vite** - Lightning-fast build tool
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **React Icons** - Icon library
- **React Toastify** - Toast notifications
- **Modern CSS** - Custom design system with animations

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas)

### Setup Instructions

1. **Clone or navigate to the project directory:**
```bash
cd "E-Commerce Website"
```

2. **Install backend dependencies:**
```bash
npm install
```

3. **Install frontend dependencies:**
```bash
cd client
npm install
cd ..
```

4. **Configure environment variables:**
   - The `.env` file is already created with default settings
   - For production, update `MONGODB_URI` and `JWT_SECRET` in `.env`

5. **Seed the database with sample data:**
```bash
node server/seed.js
```

This will create:
- Sample products (12 mobile accessories)
- Admin user (email: admin@mobileshop.com, password: admin123)
- Regular user for testing

## 🎯 Running the Application

### Development Mode (Recommended)

**Option 1: Run both frontend and backend together:**
```bash
npm run dev
```

**Option 2: Run separately:**

Terminal 1 (Backend):
```bash
npm run server
```

Terminal 2 (Frontend):
```bash
npm run client
```

### Access the Application
- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000

## 👨‍💼 Admin Access

Default admin credentials:
- **Email:** admin@mobileshop.com
- **Password:** admin123

Access admin dashboard: http://localhost:3000/admin

## 📁 Project Structure

```
E-Commerce Website/
├── server/                 # Backend code
│   ├── models/            # MongoDB models
│   │   ├── Product.js
│   │   ├── User.js
│   │   └── Order.js
│   ├── routes/            # API routes
│   │   ├── productRoutes.js
│   │   ├── userRoutes.js
│   │   └── orderRoutes.js
│   ├── middleware/        # Auth middleware
│   │   └── authMiddleware.js
│   ├── server.js          # Express server
│   └── seed.js            # Database seeder
│
├── client/                # Frontend code
│   ├── src/
│   │   ├── components/    # React components
│   │   │   ├── Navbar/
│   │   │   ├── ProductCard/
│   │   │   └── ProtectedRoute.jsx
│   │   ├── context/       # React context
│   │   │   ├── AuthContext.jsx
│   │   │   └── CartContext.jsx
│   │   ├── pages/         # Page components
│   │   │   ├── Home/
│   │   │   ├── Login/
│   │   │   └── Admin/
│   │   ├── utils/         # Utilities
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css      # Design system
│   └── package.json
│
├── .env                   # Environment variables
├── .gitignore
├── package.json
└── README.md
```

## 🎨 Product Categories

- 📱 Cases
- 🔌 Chargers
- 🎧 Headphones
- 🛡️ Screen Protectors
- 🔗 Cables
- 🔋 Power Banks
- 🚗 Holders
- 📦 Other

## 🔐 API Endpoints

### Products
- `GET /api/products` - Get all products (with filters)
- `GET /api/products/featured` - Get featured products
- `GET /api/products/bestsellers` - Get bestseller products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (Admin only)
- `PUT /api/products/:id` - Update product (Admin only)
- `DELETE /api/products/:id` - Delete product (Admin only)

### Users
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - Login user
- `GET /api/users/profile` - Get user profile (Protected)
- `PUT /api/users/profile` - Update profile (Protected)

### Orders
- `POST /api/orders` - Create order (Protected)
- `GET /api/orders/myorders` - Get user orders (Protected)
- `GET /api/orders/:id` - Get order by ID (Protected)
- `GET /api/orders` - Get all orders (Admin only)

## 🎯 Key Features Implementation

### Authentication
- JWT-based authentication
- Password hashing with bcryptjs
- Protected routes for admin and users
- Persistent login with localStorage

### Shopping Cart
- Add/remove products
- Update quantities
- Calculate totals
- localStorage persistence

### Admin Dashboard
- Modern table interface
- Modal-based product form
- Real-time search
- Full CRUD operations
- Stock management

### Design System
- Custom CSS variables
- Gradient backgrounds
- Glassmorphism effects
- Smooth animations
- Responsive design
- Mobile-first approach

## 🌟 Design Highlights

- **Modern Aesthetics** - Vibrant gradients and premium color palette
- **Smooth Animations** - Micro-interactions for better UX
- **Glassmorphism** - Modern frosted glass effects
- **Responsive** - Works on all device sizes
- **Typography** - Google Fonts (Inter) for clean look
- **Icons** - React Icons for consistent iconography

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🔧 Available Scripts

- `npm run dev` - Run both frontend and backend
- `npm run server` - Run backend only
- `npm run client` - Run frontend only
- `npm start` - Production server
- `node server/seed.js` - Seed database

## 🛠️ Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running locally on port 27017
- Or update `MONGODB_URI` in `.env` with your MongoDB Atlas connection string

### Port Already in Use
- Backend (5000): Update `PORT` in `.env`
- Frontend (3000): Update in `client/vite.config.js`

### Dependencies Issues
```bash
# Clear node_modules and reinstall
rm -rf node_modules client/node_modules
npm install
cd client && npm install
```

## 📄 License

This project is licensed under the ISC License.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 👨‍💻 Author

Built with ❤️ using MERN Stack

---

**Happy Shopping! 🛍️**
