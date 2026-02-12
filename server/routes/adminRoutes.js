import express from 'express';
import { protect, admin } from '../middleware/authMiddleware.js';
import Order from '../models/Order.js';
import User from '../models/User.js';
import Product from '../models/Product.js';

const router = express.Router();

// @route   GET /api/admin/stats
// @desc    Get dashboard statistics
// @access  Private/Admin
router.get('/stats', protect, admin, async (req, res) => {
    try {
        const totalUsers = await User.countDocuments();
        const totalOrders = await Order.countDocuments();
        const totalProducts = await Product.countDocuments();

        const orders = await Order.find({ isPaid: true });
        const totalRevenue = orders.reduce((acc, item) => acc + item.totalPrice, 0);

        const recentOrders = await Order.find({})
            .sort({ createdAt: -1 })
            .limit(5)
            .populate('user', 'name email avatar');

        res.json({
            success: true,
            stats: {
                totalUsers,
                totalOrders,
                totalProducts,
                totalRevenue
            },
            recentOrders
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// @route   GET /api/admin/analytics
// @desc    Get sales analytics
// @access  Private/Admin
router.get('/analytics', protect, admin, async (req, res) => {
    try {
        // Simple aggregate for sales by date (last 30 days)
        const date = new Date();
        date.setDate(date.getDate() - 30);

        const salesData = await Order.aggregate([
            {
                $match: {
                    createdAt: { $gte: date },
                    isPaid: true
                }
            },
            {
                $group: {
                    _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
                    totalSales: { $sum: "$totalPrice" },
                    orderCount: { $sum: 1 }
                }
            },
            { $sort: { _id: 1 } }
        ]);

        const categoryData = await Product.aggregate([
            {
                $group: {
                    _id: "$category",
                    count: { $sum: 1 }
                }
            }
        ]);

        res.json({
            success: true,
            salesData,
            categoryData
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

export default router;
