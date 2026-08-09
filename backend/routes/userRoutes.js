const express = require('express');
const router  = express.Router();
const { protect } = require('../middleware/auth');
const {
  register,
  login,
  getProfile,
  updateProfile,
  saveProduct,
  unsaveProduct,
} = require('../controllers/userController');

// @route   POST /api/users/register
// @desc    Register a new user
// @access  Public
router.post('/register', register);

// @route   POST /api/users/login
// @desc    Authenticate user & get token
// @access  Public
router.post('/login', login);

// @route   GET /api/users/profile
// @desc    Get current user profile
// @access  Private
router.get('/profile', protect, getProfile);

// @route   PUT /api/users/profile
// @desc    Update user profile
// @access  Private
router.put('/profile', protect, updateProfile);

// @route   POST /api/users/saved/:productId
// @desc    Save a product to user's saved list
// @access  Private
router.post('/saved/:productId', protect, saveProduct);

// @route   DELETE /api/users/saved/:productId
// @desc    Remove a product from user's saved list
// @access  Private
router.delete('/saved/:productId', protect, unsaveProduct);

module.exports = router;
