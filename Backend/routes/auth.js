const express = require('express');
const router = express.Router();
const User = require('../models/user');
const { updateUser } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware'); // ✅ FIXED path

// 🔐 LOGIN ROUTE
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        console.log("📦 Incoming data:", req.body);

        const user = await User.findOne({ email });

        if (!user || user.password.trim() !== password.trim()) {
            return res.status(401).json({ message: "Invalid credentials" });
        }

        // 🔑 Generate JWT token
        const jwt = require('jsonwebtoken');
        const token = jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET, {
            expiresIn: process.env.JWT_EXPIRES_IN || '30d',
        });

        res.json({
            message: "✅ Login successful!",
            user,
            token
        });
    } catch (err) {
        console.error("❌ Error in login:", err);
        res.status(500).json({ message: "Server error" });
    }
});

// ✅ PROFILE UPDATE ROUTE (Protected)
router.put('/update', protect, updateUser);

module.exports = router;

