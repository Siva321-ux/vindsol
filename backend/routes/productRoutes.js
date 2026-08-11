const express = require('express');
const router  = express.Router();
const { protect } = require('../middleware/auth');
const {
  getProducts,
  getVCHPProducts,
  getProductsByCategory,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require('../controllers/productController');

// @route   GET /api/products
// @desc    Get all active products (supports ?category=, ?search=, ?minCapacity=, ?maxCapacity=, ?refrigerant=)
// @access  Public
router.get('/', getProducts);

// @route   GET /api/products/vchp
// @desc    Get all VCHP commercial heat pump models (full spec)
// @access  Public
router.get('/vchp', getVCHPProducts);

// @route   GET /api/products/category/:category
// @desc    Get products by category
// @access  Public
router.get('/category/:category', getProductsByCategory);

// @route   GET /api/products/:id
// @desc    Get single product by ID
// @access  Public
router.get('/:id', getProductById);

// @route   POST /api/products
// @desc    Create a new product
// @access  Private / Admin
router.post('/', protect, createProduct);

// @route   PUT /api/products/:id
// @desc    Update a product by ID
// @access  Private / Admin
router.put('/:id', protect, updateProduct);

// @route   DELETE /api/products/:id
// @desc    Soft-delete a product by ID
// @access  Private / Admin
router.delete('/:id', protect, deleteProduct);

module.exports = router;
