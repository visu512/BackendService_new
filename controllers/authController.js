// const AuthUser = require('../models/AuthUser'); //  import
// const jwt = require('jsonwebtoken');

// const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

// // Generate JWT Token
// const generateToken = (userId) => {
//     return jwt.sign({ userId }, JWT_SECRET, { expiresIn: '7d' });
// };

// // Signup
// exports.signup = async (req, res) => {
//     try {
//         const { name, email, password } = req.body;

//         // Check if user already exists
//         const existingUser = await AuthUser.findOne({ email }); // Changed
//         if (existingUser) {
//             return res.status(400).json({ error: 'User already exists with this email' });
//         }

//         // Create new user
//         const user = new AuthUser({ name, email, password }); // Changed
//         await user.save();

//         // Generate token
//         const token = generateToken(user._id);

//         res.status(201).json({
//             message: 'User created successfully',
//             token,
//             user: {
//                 id: user._id,
//                 name: user.name,
//                 email: user.email,
//                 role: user.role
//             }
//         });
//     } catch (error) {
//         console.error('Signup error:', error);
//         res.status(500).json({ error: 'Server error during signup' });
//     }
// };

// // Login
// exports.login = async (req, res) => {
//     try {
//         const { email, password } = req.body;

//         // Find user
//         const user = await AuthUser.findOne({ email }); // Changed
//         if (!user) {
//             return res.status(400).json({ error: 'Invalid email or password' });
//         }

//         // Check password
//         const isMatch = await user.comparePassword(password);
//         if (!isMatch) {
//             return res.status(400).json({ error: 'Invalid email or password' });
//         }

//         // Generate token
//         const token = generateToken(user._id);

//         res.json({
//             message: 'Login successful',
//             token,
//             user: {
//                 id: user._id,
//                 name: user.name,
//                 email: user.email,
//                 role: user.role
//             }
//         });
//     } catch (error) {
//         console.error('Login error:', error);
//         res.status(500).json({ error: 'Server error during login' });
//     }
// };











const AuthUser = require('../models/AuthUser');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

// Generate JWT Token
const generateToken = (userId) => {
    return jwt.sign({ userId }, JWT_SECRET, { expiresIn: '7d' });
};

// Signup
exports.signup = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Check if user already exists
        const existingUser = await AuthUser.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ error: 'User already exists with this email' });
        }

        // Create new user
        const user = new AuthUser({ name, email, password });
        await user.save();

        // Generate token
        const token = generateToken(user._id);

        res.status(201).json({
            message: 'User created successfully',
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });
    } catch (error) {
        console.error('Signup error:', error);
        res.status(500).json({ error: 'Server error during signup' });
    }
};

// Login
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find user
        const user = await AuthUser.findOne({ email });
        if (!user) {
            return res.status(400).json({ error: 'Invalid email or password' });
        }

        // Check password
        const isMatch = await user.comparePassword(password);
        if (!isMatch) {
            return res.status(400).json({ error: 'Invalid email or password' });
        }

        // Generate token
        const token = generateToken(user._id);

        res.json({
            message: 'Login successful',
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ error: 'Server error during login' });
    }
};

//  Get Profile Function (Missing tha)
exports.getProfile = async (req, res) => {
    try {
        const user = await AuthUser.findById(req.userId).select('-password');
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        res.json({ 
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                isEmailVerified: user.isEmailVerified
            }
        });
    } catch (error) {
        console.error('Get profile error:', error);
        res.status(500).json({ error: 'Server error' });
    }
};