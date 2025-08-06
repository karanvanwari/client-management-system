const express = require('express');
const router = express.Router();
const { registerUser, loginUser } = require('../controllers/authController');

// Route: POST /api/auth/register
router.post('/register', registerUser);

// Route: POST /api/auth/login
router.post('/login', loginUser);

module.exports = router;

// Temporary test route - add this
router.get('/test-connection', async (req, res) => {
  try {
    const mongoose = require('mongoose');
    const connectionStatus = mongoose.connection.readyState;
    
    res.json({
      message: 'Backend is running',
      mongoConnection: connectionStatus === 1 ? 'Connected' : 'Not Connected',
      database: mongoose.connection.name,
      collections: Object.keys(mongoose.connection.collections)
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
