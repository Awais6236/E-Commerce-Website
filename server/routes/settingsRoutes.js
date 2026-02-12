import express from 'express';
import { protect, admin } from '../middleware/authMiddleware.js';
import Settings from '../models/Settings.js';

const router = express.Router();

// @route   GET /api/settings
// @desc    Get site settings (Public)
router.get('/', async (req, res) => {
    try {
        let settings = await Settings.findOne();
        if (!settings) {
            settings = await Settings.create({});
        }
        res.json({ success: true, settings });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// @route   PUT /api/settings
// @desc    Update site settings (Admin)
router.put('/', protect, admin, async (req, res) => {
    try {
        let settings = await Settings.findOne();
        if (!settings) {
            settings = new Settings({});
        }

        Object.assign(settings, req.body);
        const updatedSettings = await settings.save();

        res.json({ success: true, settings: updatedSettings });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
});

export default router;
