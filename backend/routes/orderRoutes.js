const express = require('express');
const router  = express.Router();
const { createOrder, getMyOrders, getOrderById } = require('../controllers/orderController');

// @route   POST /api/orders
// @desc    Create & save new order to MongoDB
// @access  Public
router.post('/', createOrder);

// @route   GET /api/orders
// @desc    Get orders list
// @access  Public
router.get('/', getMyOrders);

// @route   GET /api/orders/:id
// @desc    Get single order by orderId
// @access  Public
router.get('/:id', getOrderById);

module.exports = router;
