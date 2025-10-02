const mongoose = require('mongoose');

const OtpSchema = new mongoose.Schema({
    email: { 
        type: String, 
        required: true 
    },
    otp: { 
        type: String, 
        required: true 
    },
    type: { 
        type: String, 
        enum: ['email_verification', 'password_reset'], 
        default: 'email_verification' 
    },
    expiresAt: { 
        type: Date, 
        required: true 
    },
    isUsed: {
        type: Boolean,
        default: false
    }
}, { 
    timestamps: true 
});

// Auto delete OTP after expiry
OtpSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

module.exports = mongoose.model('Otp', OtpSchema);