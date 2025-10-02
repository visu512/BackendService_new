const express = require('express');
const router = express.Router();

// Debug imports
try {
    const authController = require('../controllers/authController');
    const authMiddleware = require('../middleware/auth');
    
    console.log(' authMiddleware:', Object.keys(authMiddleware));
    console.log(' signup type:', typeof authController.signup);
    console.log(' login type:', typeof authController.login);
    console.log(' getProfile type:', typeof authController.getProfile);
    console.log(' authenticateToken type:', typeof authMiddleware.authenticateToken);
    console.log(' authController:', Object.keys(authController));
    
    // Use the imported functions
    router.post('/signup', authController.signup);
    router.post('/login', authController.login);
    router.get('/profile', authMiddleware.authenticateToken, authController.getProfile);
    
} catch (error) {
    console.error(' Import error:', error);
    // Fallback routes
    router.post('/signup', (req, res) => res.json({ message: 'Signup' }));
    router.post('/login', (req, res) => res.json({ message: 'Login' }));
}

module.exports = router;