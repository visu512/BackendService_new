const AuthUser = require('../models/AuthUser');
const Otp = require('../models/Otp');
const { generateOTP, sendOTPEmail } = require('../services/emailService');

// Send OTP to Email
// exports.sendOtp = async (req, res) => {
//     try {
//         const { email } = req.body;

//         console.log("📧 OTP request received for:", email);

//         if (!email) {
//             return res.status(400).json({ 
//                 success: false, 
//                 error: 'Email is required' 
//             });
//         }

//         // Generate OTP
//         const otp = generateOTP();
//         const expiresAt = new Date(Date.now() + 10 * 60 * 1000);

//         console.log(`🔐 Generated OTP: ${otp} for ${email}`);

//         // Save OTP to database
//         try {
//             await Otp.create({
//                 email,
//                 otp,
//                 type: 'email_verification',
//                 expiresAt
//             });
//             console.log("✅ OTP saved to database");
//         } catch (dbError) {
//             console.error("❌ Database error:", dbError);
//             return res.status(500).json({ 
//                 success: false, 
//                 error: 'Database error while saving OTP' 
//             });
//         }

//         //  Use default name instead of user.name
//         let emailSent = false;
//         try {
//             emailSent = await sendOTPEmail(email, otp, "User"); // Default name
//             console.log("📨 Email sent:", emailSent);
//         } catch (emailError) {
//             console.error("❌ Email sending error:", emailError);
//             // Continue even if email fails
//         }

//         res.json({ 
//             success: true, 
//             message: emailSent ? 'OTP sent to your email' : 'OTP generated (email not configured)',
//             otp: otp, // Testing ke liye
//             expiresIn: '10 minutes'
//         });

//     } catch (error) {
//         console.error('❌ Send OTP error:', error);
//         res.status(500).json({ 
//             success: false, 
//             error: 'Server error: ' + error.message 
//         });
//     }
// };


// otpController.js
exports.sendOtp = async (req, res) => {
    try {
        const { email } = req.body;
        console.log("📧 OTP request received for:", email);

        if (!email) {
            return res.status(400).json({ 
                success: false, 
                error: 'Email is required' 
            });
        }

        //  User ka name database se lein (agar exists karta hai)
        let userName = "User"; // Default name
        const user = await AuthUser.findOne({ email });
        if (user && user.name) {
            userName = user.name;
            console.log("👤 User name found:", userName);
        } else {
            console.log("👤 Using default name");
        }

        // Generate OTP
        const otp = generateOTP();
        const expiresAt = new Date(Date.now() + 10 * 60 * 1000);

        console.log(`🔐 Generated OTP: ${otp} for ${email}`);

        // Save OTP to database
        await Otp.create({
            email,
            otp,
            type: 'email_verification',
            expiresAt
        });

        console.log("✅ OTP saved to database");

        // ✅ User ka actual name bhejein
        let emailSent = false;
        try {
            emailSent = await sendOTPEmail(email, otp, userName); // Actual name
            console.log("📨 Email sent:", emailSent);
        } catch (emailError) {
            console.error("❌ Email sending error:", emailError);
        }

        res.json({ 
            success: true, 
            message: emailSent ? 'OTP sent to your email' : 'OTP sent successfully',
            otp: otp,
            expiresIn: '10 minutes'
        });

    } catch (error) {
        console.error('❌ Send OTP error:', error);
        res.status(500).json({ 
            success: false, 
            error: 'Server error: ' + error.message 
        });
    }
};

// Verify OTP (same as before)
exports.verifyOtp = async (req, res) => {
    try {
        const { email, otp } = req.body;

        console.log("🔍 OTP verification for:", email, "OTP:", otp);

        if (!email || !otp) {
            return res.status(400).json({ 
                success: false, 
                error: 'Email and OTP are required' 
            });
        }

        // Find valid OTP
        const otpRecord = await Otp.findOne({
            email,
            otp,
            expiresAt: { $gt: new Date() },
            isUsed: false
        });

        console.log("📋 OTP record found:", otpRecord ? "Yes" : "No");

        if (!otpRecord) {
            return res.status(400).json({ 
                success: false, 
                error: 'Invalid or expired OTP' 
            });
        }

        // Mark OTP as used
        otpRecord.isUsed = true;
        await otpRecord.save();

        // Update user as verified (if exists)
        await AuthUser.findOneAndUpdate(
            { email },
            { 
                isEmailVerified: true
            }
        );

        console.log(" Email verified for:", email);

        res.json({ 
            success: true, 
            message: 'Email verified successfully!' 
        });
    } catch (error) {
        console.error('❌ Verify OTP error:', error);
        res.status(500).json({ 
            success: false, 
            error: 'Server error: ' + error.message 
        });
    }
};