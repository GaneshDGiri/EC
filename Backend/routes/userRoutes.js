const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { updateUserProfile } = require('../controllers/userController');

// GET all users for the Admin Dashboard
router.get('/', async (req, res) => {
  try {
    const users = await User.find({ role: 'user' }).select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Error fetching users" });
  }
});

// PUT update profile for the Customer Portal
router.put('/profile/:id', updateUserProfile);

module.exports = router;