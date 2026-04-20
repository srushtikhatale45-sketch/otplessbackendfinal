const express = require('express');
const router = express.Router();

// Send OTP
router.post('/send-otp', async (req, res) => {
  try {
    const { phoneNumber } = req.body;
    console.log('📱 SMS OTP request received:', { phoneNumber });
    
    if (!phoneNumber || phoneNumber.length < 10) {
      return res.status(400).json({ 
        success: false, 
        message: 'Valid phone number is required' 
      });
    }
    
    // Generate a real OTP for testing
    const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
    console.log(`🎲 Generated OTP for ${phoneNumber}: ${otpCode}`);
    
    // In production, send actual SMS here
    // For now, just log it
    
    res.json({ 
      success: true, 
      message: 'SMS OTP sent successfully',
      channel: 'sms',
      devOtp: otpCode // Send OTP back for testing
    });
  } catch (error) {
    console.error('Send OTP error:', error);
    res.status(500).json({ success: false, message: 'Failed to send OTP' });
  }
});

// Verify OTP
router.post('/verify-otp', async (req, res) => {
  try {
    const { phoneNumber, otpCode, name } = req.body;
    console.log('🔐 Verify OTP request:', { phoneNumber, otpCode, name });
    
    if (!phoneNumber || !otpCode) {
      return res.status(400).json({ 
        success: false, 
        verified: false,
        message: 'Phone number and OTP code are required' 
      });
    }
    
    // For testing, accept any 6-digit code
    // In production, verify against database
    if (otpCode.length === 6) {
      res.json({ 
        success: true, 
        verified: true, 
        message: 'Phone number verified successfully via SMS',
        channel: 'sms',
        user: {
          id: Date.now(),
          name: name || 'User',
          mobileNumber: phoneNumber,
          isVerified: true,
          preferredChannel: 'sms'
        }
      });
    } else {
      res.status(400).json({ 
        success: false, 
        verified: false,
        message: 'Invalid OTP code. Please try again.' 
      });
    }
  } catch (error) {
    console.error('Verify OTP error:', error);
    res.status(500).json({ success: false, verified: false, message: 'Failed to verify OTP' });
  }
});

// Resend OTP
router.post('/resend-otp', async (req, res) => {
  try {
    const { phoneNumber } = req.body;
    console.log('🔄 Resend OTP request:', { phoneNumber });
    
    if (!phoneNumber) {
      return res.status(400).json({ success: false, message: 'Phone number is required' });
    }
    
    const newOtp = Math.floor(100000 + Math.random() * 900000).toString();
    console.log(`🎲 New OTP for ${phoneNumber}: ${newOtp}`);
    
    res.json({ 
      success: true, 
      message: 'OTP resent successfully',
      channel: 'sms',
      devOtp: newOtp
    });
  } catch (error) {
    console.error('Resend OTP error:', error);
    res.status(500).json({ success: false, message: 'Failed to resend OTP' });
  }
});

// Test route
router.get('/test', (req, res) => {
  res.json({ 
    success: true, 
    message: 'SMS routes are working!',
    endpoints: [
      'POST /api/sms/send-otp',
      'POST /api/sms/verify-otp',
      'POST /api/sms/resend-otp'
    ]
  });
});

module.exports = router;