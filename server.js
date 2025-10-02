const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const connectDB = require('./config/database');

const app = express();
const PORT = 3000;

require('dotenv').config();

// Database connection
connectDB();

// Middleware
app.use(cors());
app.use(bodyParser.json());

// easily extend ho 
app.use('/api/auth', require('./routes/authRoute'));
app.use('/api/otp', require('./routes/otpRoutes'));
app.use('/api', require('./routes/UserRoutes'));
app.use('/api', require('./routes/UserDetailsRoute'));



// Health check
app.get('/api/health', (req, res) => {
    res.json({ 
        message: 'Server is running!', 
        timestamp: new Date().toISOString() 
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`📊 Available APIs:`);
    console.log(`   POST /api/users`);
    console.log(`   GET  /api/users`);
    console.log(`   POST /api/userdetails`);
    console.log(`   GET  /api/userdetails`);
    console.log(`   GET  /api/health`);
});


