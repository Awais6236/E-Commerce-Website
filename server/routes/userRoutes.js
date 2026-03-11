import express from 'express';
import User from '../models/User.js';
import Order from '../models/Order.js';
import { protect, admin, generateToken } from '../middleware/authMiddleware.js';

const router = express.Router();

// @route   POST /api/users/register
// @desc    Register a new user
// @access  Public
router.post('/register', async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Check if user exists
        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ success: false, message: 'User already exists' });
        }

        // Create user
        const user = await User.create({
            name,
            email,
            password
        });

        if (user) {
            res.status(201).json({
                success: true,
                user: {
                    _id: user._id,
                    name: user.name,
                    email: user.email,
                    isAdmin: user.isAdmin,
                    role: user.role,
                    avatar: user.avatar
                },
                token: generateToken(user._id)
            });
        }
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
});

// @route   POST /api/users/login
// @desc    Login user
// @access  Public
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find user
        const user = await User.findOne({ email });

        if (user && (await user.comparePassword(password))) {
            res.json({
                success: true,
                user: {
                    _id: user._id,
                    name: user.name,
                    email: user.email,
                    isAdmin: user.isAdmin,
                    role: user.role,
                    avatar: user.avatar
                },
                token: generateToken(user._id)
            });
        } else {
            res.status(401).json({ success: false, message: 'Invalid email or password' });
        }
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
});

// @route   GET /api/users/profile
// @desc    Get user profile
// @access  Private
router.get('/profile', protect, async (req, res) => {
    try {
        const user = await User.findById(req.user._id).select('-password');
        res.json({ success: true, user });
    } catch (error) {
        res.status(404).json({ success: false, message: 'User not found' });
    }
});

// @route   GET /api/users/profile/stats
// @desc    Get user account statistics
// @access  Private
router.get('/profile/stats', protect, async (req, res) => {
    try {
        const orderCount = await Order.countDocuments({ user: req.user._id });
        const orders = await Order.find({ user: req.user._id, isPaid: true });
        const totalSpent = orders.reduce((acc, order) => acc + order.totalPrice, 0);

        res.json({
            success: true,
            stats: {
                orderCount,
                totalSpent: totalSpent.toFixed(2)
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// @route   PUT /api/users/profile
// @desc    Update user profile
// @access  Private
router.put('/profile', protect, async (req, res) => {
    try {
        const user = await User.findById(req.user._id);

        if (user) {
            user.name = req.body.name || user.name;
            user.email = req.body.email || user.email;
            user.phone = req.body.phone || user.phone;

            if (req.body.address) {
                user.address = req.body.address;
            }

            if (req.body.password) {
                user.password = req.body.password;
            }

            if (req.body.avatar) {
                user.avatar = req.body.avatar;
            }

            const updatedUser = await user.save();

            res.json({
                success: true,
                user: {
                    _id: updatedUser._id,
                    name: updatedUser.name,
                    email: updatedUser.email,
                    isAdmin: updatedUser.isAdmin,
                    role: updatedUser.role,
                    phone: updatedUser.phone,
                    address: updatedUser.address,
                    avatar: updatedUser.avatar
                }
            });
        } else {
            res.status(404).json({ success: false, message: 'User not found' });
        }
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
});

// @route   GET /api/users
// @desc    Get all users (Admin only)
// @access  Private/Admin
router.get('/', protect, admin, async (req, res) => {
    try {
        const users = await User.find({}).sort({ createdAt: -1 }).select('-password');
        res.json({ success: true, users });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// @route   PUT /api/users/:id/block
// @desc    Block/Unblock user (Admin)
router.put('/:id/block', protect, admin, async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (user) {
            user.isBlocked = !user.isBlocked;
            await user.save();
            res.json({ success: true, message: `User ${user.isBlocked ? 'blocked' : 'unblocked'}` });
        } else {
            res.status(404).json({ success: false, message: 'User not found' });
        }
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
});

// @route   PUT /api/users/:id/role
// @desc    Update user role (Admin)
router.put('/:id/role', protect, admin, async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (user) {
            user.role = req.body.role || user.role;
            user.isAdmin = user.role === 'admin';
            await user.save();
            res.json({ success: true, message: 'User role updated', role: user.role });
        } else {
            res.status(404).json({ success: false, message: 'User not found' });
        }
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
});

// Wishlist Routes

// @route   POST /api/users/wishlist/:id
// @desc    Add/Remove product from wishlist
router.post('/wishlist/:id', protect, async (req, res) => {
    try {
        const user = await User.findById(req.user._id);
        const productId = req.params.id;

        const index = user.wishlist.indexOf(productId);
        if (index > -1) {
            user.wishlist.splice(index, 1);
            await user.save();
            res.json({ success: true, message: 'Removed from wishlist', action: 'removed' });
        } else {
            user.wishlist.push(productId);
            await user.save();
            res.json({ success: true, message: 'Added to wishlist', action: 'added' });
        }
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
});

// @route   GET /api/users/wishlist
// @desc    Get user wishlist
router.get('/wishlist', protect, async (req, res) => {
    try {
        const user = await User.findById(req.user._id).populate('wishlist');
        res.json({ success: true, wishlist: user.wishlist });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
});

// Cart Routes

// @route   GET /api/users/cart
// @desc    Get user cart
router.get('/cart', protect, async (req, res) => {
    try {
        const user = await User.findById(req.user._id).populate('cart.product');
        res.json({ success: true, cart: user.cart });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
});

// @route   POST /api/users/cart
// @desc    Update user cart
router.post('/cart', protect, async (req, res) => {
    try {
        const user = await User.findById(req.user._id);
        if (user) {
            user.cart = req.body.cart.map(item => ({
                product: item.product || item._id, // Handle different formats
                quantity: item.quantity
            }));
            await user.save();
            res.json({ success: true, message: 'Cart updated' });
        }
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
});

export default router;
