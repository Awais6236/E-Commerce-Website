import express from 'express';
import { protect, admin } from '../middleware/authMiddleware.js';
import Coupon from '../models/Coupon.js';

const router = express.Router();

// @route   GET /api/coupons
// @desc    Get all coupons (Admin)
router.get('/', protect, admin, async (req, res) => {
    try {
        const coupons = await Coupon.find({}).sort({ createdAt: -1 });
        res.json({ success: true, coupons });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// @route   POST /api/coupons
// @desc    Create a coupon (Admin)
router.post('/', protect, admin, async (req, res) => {
    try {
        const { code, discount, discountType, expiryDate, usageLimit, minOrderAmount } = req.body;

        const couponExists = await Coupon.findOne({ code });
        if (couponExists) {
            return res.status(400).json({ success: false, message: 'Coupon code already exists' });
        }

        const coupon = await Coupon.create({
            code,
            discount,
            discountType,
            expiryDate,
            usageLimit,
            minOrderAmount
        });

        res.status(201).json({ success: true, coupon });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
});

// @route   PUT /api/coupons/:id
// @desc    Update a coupon (Admin)
router.put('/:id', protect, admin, async (req, res) => {
    try {
        const coupon = await Coupon.findById(req.params.id);
        if (coupon) {
            coupon.code = req.body.code || coupon.code;
            coupon.discount = req.body.discount || coupon.discount;
            coupon.discountType = req.body.discountType || coupon.discountType;
            coupon.expiryDate = req.body.expiryDate || coupon.expiryDate;
            coupon.isActive = req.body.isActive !== undefined ? req.body.isActive : coupon.isActive;
            coupon.usageLimit = req.body.usageLimit !== undefined ? req.body.usageLimit : coupon.usageLimit;
            coupon.minOrderAmount = req.body.minOrderAmount || coupon.minOrderAmount;

            const updatedCoupon = await coupon.save();
            res.json({ success: true, coupon: updatedCoupon });
        } else {
            res.status(404).json({ success: false, message: 'Coupon not found' });
        }
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
});

// @route   DELETE /api/coupons/:id
// @desc    Delete a coupon (Admin)
router.delete('/:id', protect, admin, async (req, res) => {
    try {
        const coupon = await Coupon.findById(req.params.id);
        if (coupon) {
            await coupon.deleteOne();
            res.json({ success: true, message: 'Coupon removed' });
        } else {
            res.status(404).json({ success: false, message: 'Coupon not found' });
        }
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// @route   POST /api/coupons/validate
// @desc    Validate a coupon (Public/User)
router.post('/validate', protect, async (req, res) => {
    try {
        const { code } = req.body;
        const coupon = await Coupon.findOne({ code, isActive: true });

        if (!coupon) {
            return res.status(404).json({ success: false, message: 'Invalid or inactive coupon' });
        }

        if (new Date() > coupon.expiryDate) {
            return res.status(400).json({ success: false, message: 'Coupon has expired' });
        }

        if (coupon.usageLimit !== null && coupon.usedCount >= coupon.usageLimit) {
            return res.status(400).json({ success: false, message: 'Coupon usage limit reached' });
        }

        res.json({
            success: true,
            discount: coupon.discount,
            discountType: coupon.discountType,
            minOrderAmount: coupon.minOrderAmount
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

export default router;
