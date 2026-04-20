const express = require('express');
const router = express.Router();

// Check authentication
router.get('/check', (req, res) => {
  console.log('🔍 Auth check request');
  console.log('Cookies:', req.cookies);
  
  const token = req.cookies?.accessToken;
  
  res.json({ 
    success: true, 
    isAuthenticated: !!token,
    message: token ? 'User is authenticated' : 'User is not authenticated'
  });
});

// Logout
router.post('/logout', (req, res) => {
  console.log('🚪 Logout request');
  
  res.clearCookie('accessToken', {
    httpOnly: true,
    secure: true,
    sameSite: 'lax'
  });
  
  res.clearCookie('refreshToken', {
    httpOnly: true,
    secure: true,
    sameSite: 'lax'
  });
  
  res.json({ 
    success: true, 
    message: 'Logged out successfully' 
  });
});

// Test route
router.get('/test', (req, res) => {
  res.json({ 
    success: true, 
    message: 'Auth routes are working!' 
  });
});

module.exports = router;