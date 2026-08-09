const express = require('express');
const router  = express.Router();
const { protect } = require('../middleware/auth');
const {
  calculateDomestic,
  calculatePool,
  calculateCommercial,
  calculateThermodynamic,
  calculateCustom,
  getHistory,
} = require('../controllers/calculatorController');

// @route   POST /api/calculator/domestic
// @desc    Calculate Domestic Hot Water heat pump requirements
// @access  Public
router.post('/domestic', calculateDomestic);

// @route   POST /api/calculator/swimming-pool
// @desc    Calculate Swimming Pool heating requirements
// @access  Public
router.post('/swimming-pool', calculatePool);

// @route   POST /api/calculator/commercial
// @desc    Calculate Commercial heating requirements
// @access  Public
router.post('/commercial', calculateCommercial);

// @route   POST /api/calculator/thermodynamic
// @desc    Calculate Thermodynamic / Solar heat pump requirements
// @access  Public
router.post('/thermodynamic', calculateThermodynamic);

// @route   POST /api/calculator/custom
// @desc    Calculate custom capacity requirements
// @access  Public
router.post('/custom', calculateCustom);

// @route   GET /api/calculator/history
// @desc    Get user's past calculation history
// @access  Private
router.get('/history', protect, getHistory);

module.exports = router;
