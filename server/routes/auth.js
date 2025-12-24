const express = require('express');
const router = express.Router();

// Simple authentication middleware (can be enhanced with JWT)
// For now, we'll use a simple token-based approach
const validTokens = new Set(['monday-employee-token']); // In production, use proper JWT

// Mock authentication - in production, integrate with Monday's auth system
router.post('/login', (req, res) => {
  const { email, password } = req.body;
  
  // Mock authentication - replace with actual Monday auth
  if (email && password) {
    const token = 'monday-employee-token';
    res.json({
      token,
      user: {
        id: 'user-123',
        email,
        name: email.split('@')[0]
      }
    });
  } else {
    res.status(401).json({ error: 'Invalid credentials' });
  }
});

// Verify token middleware
const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.replace('Bearer ', '');
  
  if (token && validTokens.has(token)) {
    req.user = { id: 'user-123' }; // In production, decode JWT
    next();
  } else {
    res.status(401).json({ error: 'Unauthorized' });
  }
};

module.exports = router;
module.exports.verifyToken = verifyToken;

