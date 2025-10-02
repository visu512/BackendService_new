const express = require('express');
const router = express.Router();
const { sendOtp, verifyOtp } = require('../controllers/otpController');

// POST - Send OTP (Android app ke liye)
router.post('/send-otp', sendOtp);

// POST - Verify OTP (Android app ke liye)  
router.post('/verify-otp', verifyOtp);

// GET route for browser testing (temporary)
router.get('/send-otp', (req, res) => {
    res.json({ 
        error: 'Use POST method to send OTP',
        example: {
            method: 'POST',
            url: '/api/otp/send-otp',
            body: { "email": "user@example.com" }
        }
    });
});

module.exports = router;