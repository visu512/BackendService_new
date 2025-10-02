// services/emailService.js
const nodemailer = require('nodemailer');

// ✅ generateOTP function ko OUTSIDE rakhein (sendOTPEmail ke bahar)
const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

const sendOTPEmail = async (email, otp, name) => {
  try {
    console.log('🔧 Checking environment variables...');
    console.log('📧 EMAIL_USER:', process.env.EMAIL_USER);
    console.log('🔑 EMAIL_PASS length:', process.env.EMAIL_PASS ? process.env.EMAIL_PASS.length : 'NOT FOUND');

    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      console.log('❌ Environment variables missing');
      return false;
    }

    console.log(`📧 Attempting to send OTP ${otp} to ${email}`);

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER.trim(),
        pass: process.env.EMAIL_PASS.trim()
      }
    });


    console.log('✅ Transporter created, verifying connection...');
    await transporter.verify();
    console.log('✅ SMTP connection verified');

    const mailOptions = {
      from: `"MyBackendApp" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: 'Your OTP Verification Code',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 10px;">
          <div style="text-align: center; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 20px; border-radius: 10px 10px 0 0; color: white;">
            <h1 style="margin: 0; font-size: 24px;">MyBackendApp</h1>
            <p style="margin: 5px 0 0 0; opacity: 0.9;">Email Verification</p>
          </div>
          <div style="padding: 30px 20px;">
            <h2 style="color: #333; margin-bottom: 10px;">Hello ${name},</h2>
            <p style="color: #666; margin-bottom: 20px;">Your OTP for email verification is:</p>
            <div style="background: #f8f9fa; padding: 15px; text-align: center; font-size: 32px; font-weight: bold; letter-spacing: 8px; margin: 25px 0; border-radius: 8px; border: 2px dashed #667eea;">
              ${otp}
            </div>
            <p style="color: #888; font-size: 14px; text-align: center;">
              This OTP will expire in <strong>10 minutes</strong>.
            </p>
            <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e0e0e0; text-align: center;">
              <p style="color: #999; font-size: 12px;">
                If you didn't request this OTP, please ignore this email.
              </p>
            </div>
          </div>
        </div>
      `
    };

    console.log('📤 Sending email...');
    const result = await transporter.sendMail(mailOptions);
    console.log('✅ Email sent successfully!');
    console.log('📨 Message ID:', result.messageId);

    return true;

  } catch (error) {
    console.error('❌ EMAIL SENDING FAILED:');
    console.error('❌ Error:', error.message);
    console.error('❌ Stack:', error.stack);
    return false;
  }
};

//  Dono functions export karein
module.exports = { generateOTP, sendOTPEmail };