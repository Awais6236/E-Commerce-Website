import express from 'express';
import Stripe from 'stripe';
import dotenv from 'dotenv';
import { protect } from '../middleware/authMiddleware.js';

dotenv.config();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
const router = express.Router();

// @route   POST /api/payment/create-intent
// @desc    Create a Stripe payment intent
// @access  Private
router.post('/create-intent', protect, async (req, res) => {
    try {
        const { amount } = req.body;

        if (!amount || amount <= 0) {
            return res.status(400).json({ success: false, message: 'Invalid amount' });
        }

        const paymentIntent = await stripe.paymentIntents.create({
            amount: Math.round(amount * 100), // PKR has 2 decimal units (paisa), so multiply by 100
            currency: 'pkr',
            metadata: { integration_check: 'accept_a_payment' },
        });

        res.json({
            success: true,
            clientSecret: paymentIntent.client_secret,
            publishableKey: process.env.STRIPE_PUBLISHABLE_KEY
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

export default router;
