import express from 'express';
import upload from '../middleware/uploadMiddleware.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', protect, upload.single('image'), (req, res) => {
    if (!req.file) {
        return res.status(400).send({ message: 'No file uploaded' });
    }

    // The static middleware serves the 'uploads' folder at '/uploads'
    // So we just need the filename
    const filename = req.file.filename;

    res.send({
        success: true,
        message: 'Image uploaded successfully',
        image: `/uploads/${filename}`
    });
});

export default router;
