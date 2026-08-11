/**
 * Product Controller
 *
 * CRUD for VindSol VCHP Commercial Heat Pump products.
 * Data is read from MongoDB Atlas (CommercialProduct collection).
 * Falls back to an inline seed array only when the DB is unreachable.
 */

const mongoose          = require('mongoose');
const CommercialProduct = require('../models/CommercialProduct');

// ─── Inline fallback seed (mirrors VCHP_MODELS in mockData.js) ───────────────
// Used only when MongoDB is unavailable.

const SEED_PRODUCTS = [
  { id: 'vchp-1720',  model: 'VCHP-1720',  heatingCapacityKW: 20,  cop: '4.44', waterOutputLPH: 488,  priceRange: '₹3,20,000 – ₹3,50,000', price: '₹3,35,000',  category: 'commercial', badge: 'Compact Commercial', badgeType: 'value',     features: ['20 kW Heating Capacity', '488 LPH Hot Water'] },
  { id: 'vchp-2124',  model: 'VCHP-2124',  heatingCapacityKW: 22,  cop: '4.40', waterOutputLPH: 541,  priceRange: '₹3,60,000 – ₹3,90,000', price: '₹3,75,000',  category: 'commercial', badge: null, badgeType: null, features: ['22 kW Heating Capacity', '541 LPH Hot Water'] },
  { id: 'vchp-2528',  model: 'VCHP-2528',  heatingCapacityKW: 27,  cop: '4.50', waterOutputLPH: 648,  priceRange: '₹4,10,000 – ₹4,50,000', price: '₹4,30,000',  category: 'commercial', badge: 'Medium Commercial', badgeType: 'value',     features: ['27 kW Heating Capacity', '648 LPH Hot Water'] },
  { id: 'vchp-3640',  model: 'VCHP-3640',  heatingCapacityKW: 40,  cop: '4.35', waterOutputLPH: 1000, priceRange: '₹5,80,000 – ₹6,20,000', price: '₹6,00,000',  category: 'commercial', badge: 'Popular',           badgeType: 'value',     features: ['40 kW Heating Capacity', '1,000 LPH Hot Water'] },
  { id: 'vchp-4247',  model: 'VCHP-4247',  heatingCapacityKW: 47,  cop: '4.35', waterOutputLPH: 1172, priceRange: '₹6,80,000 – ₹7,20,000', price: '₹7,00,000',  category: 'commercial', badge: null, badgeType: null, features: ['47 kW Heating Capacity'] },
  { id: 'vchp-5058',  model: 'VCHP-5058',  heatingCapacityKW: 58,  cop: '4.30', waterOutputLPH: 1463, priceRange: '₹8,20,000 – ₹8,80,000', price: '₹8,50,000',  category: 'commercial', badge: 'Best Match',        badgeType: 'bestMatch', features: ['58 kW Heating Capacity', '1,463 LPH Hot Water'] },
  { id: 'vchp-6068',  model: 'VCHP-6068',  heatingCapacityKW: 68,  cop: '4.47', waterOutputLPH: 1671, priceRange: '₹9,50,000 – ₹10,20,000', price: '₹9,80,000', category: 'commercial', badge: 'Premium',           badgeType: 'premium',   features: ['68 kW Heating Capacity'] },
  { id: 'vchp-7076',  model: 'VCHP-7076',  heatingCapacityKW: 76,  cop: '4.29', waterOutputLPH: 1913, priceRange: '₹11,00,000 – ₹12,00,000', price: '₹11,50,000', category: 'commercial', badge: 'High Capacity',   badgeType: 'premium',   features: ['76 kW Heating Capacity'] },
  { id: 'vchp-8896',  model: 'VCHP-8896',  heatingCapacityKW: 96,  cop: '4.29', waterOutputLPH: 2417, priceRange: '₹14,00,000 – ₹15,50,000', price: '₹14,80,000', category: 'commercial', badge: null, badgeType: null, features: ['96 kW Heating Capacity'] },
  { id: 'vchp-100120', model: 'VCHP-100120', heatingCapacityKW: 115, cop: '4.42', waterOutputLPH: 2923, priceRange: '₹17,00,000 – ₹18,50,000', price: '₹17,80,000', category: 'commercial', badge: 'Industrial Grade', badgeType: 'premium', features: ['115 kW Heating Capacity'] },
  { id: 'vchp-140160', model: 'VCHP-140160', heatingCapacityKW: 150, cop: '4.41', waterOutputLPH: 3796, priceRange: '₹22,00,000 – ₹24,00,000', price: '₹23,00,000', category: 'commercial', badge: 'Heavy Industrial', badgeType: 'premium', features: ['150 kW Heating Capacity'] },
  { id: 'vchp-180200', model: 'VCHP-180200', heatingCapacityKW: 190, cop: '4.42', waterOutputLPH: 4809, priceRange: '₹28,00,000 – ₹31,00,000', price: '₹29,50,000', category: 'commercial', badge: 'Max Capacity',     badgeType: 'premium', features: ['190 kW Heating Capacity'] },
];

// ─── Helper: is DB ready? ─────────────────────────────────────────────────────
const dbReady = () => mongoose.connection.readyState === 1;

// ─── GET /api/products ────────────────────────────────────────────────────────

exports.getProducts = async (req, res) => {
  try {
    const { category, search, minCapacity, maxCapacity } = req.query;

    let products = [];

    if (dbReady()) {
      const query = { isActive: { $ne: false } };
      if (category) query.category = category;
      if (minCapacity || maxCapacity) {
        query.heatingCapacityKW = {};
        if (minCapacity) query.heatingCapacityKW.$gte = parseFloat(minCapacity);
        if (maxCapacity) query.heatingCapacityKW.$lte = parseFloat(maxCapacity);
      }
      products = await CommercialProduct.find(query).sort({ heatingCapacityKW: 1 });
    }

    if (!products.length) {
      products = SEED_PRODUCTS.filter((p) => {
        if (category && p.category !== category) return false;
        if (minCapacity && p.heatingCapacityKW < parseFloat(minCapacity)) return false;
        if (maxCapacity && p.heatingCapacityKW > parseFloat(maxCapacity)) return false;
        return true;
      });
    }

    if (search) {
      const q = search.toLowerCase();
      products = products.filter(
        (p) =>
          (p.model || '').toLowerCase().includes(q) ||
          (p.name || '').toLowerCase().includes(q)
      );
    }

    res.status(200).json({ count: products.length, products });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch products', error: err.message });
  }
};

// ─── GET /api/products/vchp ──────────────────────────────────────────────────
// Returns all VCHP commercial models (full detail)

exports.getVCHPProducts = async (req, res) => {
  try {
    let products = [];
    if (dbReady()) {
      products = await CommercialProduct.find({ isActive: { $ne: false } }).sort({ heatingCapacityKW: 1 });
    }
    if (!products.length) products = SEED_PRODUCTS;

    res.status(200).json({ count: products.length, products });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch VCHP products', error: err.message });
  }
};

// ─── GET /api/products/category/:category ────────────────────────────────────

exports.getProductsByCategory = async (req, res) => {
  try {
    const { category } = req.params;
    let products = [];

    if (dbReady()) {
      products = await CommercialProduct.find({ category, isActive: { $ne: false } }).sort({ heatingCapacityKW: 1 });
    }
    if (!products.length) {
      products = SEED_PRODUCTS.filter((p) => p.category === category);
    }

    res.status(200).json({ count: products.length, products });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch products by category', error: err.message });
  }
};

// ─── GET /api/products/:id ────────────────────────────────────────────────────

exports.getProductById = async (req, res) => {
  try {
    let product = null;

    if (dbReady()) {
      // Try by Mongo _id first, then by custom string id field
      try {
        product = await CommercialProduct.findById(req.params.id);
      } catch (_castErr) { /* not a valid ObjectId */ }

      if (!product) {
        product = await CommercialProduct.findOne({ id: req.params.id });
      }
    }

    if (!product) {
      product = SEED_PRODUCTS.find((p) => p.id === req.params.id);
    }

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.status(200).json(product);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch product', error: err.message });
  }
};

// ─── POST /api/products (Admin) ───────────────────────────────────────────────

exports.createProduct = async (req, res) => {
  try {
    const product = await CommercialProduct.create(req.body);
    res.status(201).json(product);
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ message: err.message });
    }
    res.status(500).json({ message: 'Failed to create product', error: err.message });
  }
};

// ─── PUT /api/products/:id (Admin) ────────────────────────────────────────────

exports.updateProduct = async (req, res) => {
  try {
    let product = await CommercialProduct.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );

    if (!product) {
      product = await CommercialProduct.findOneAndUpdate(
        { id: req.params.id },
        { $set: req.body },
        { new: true, runValidators: true }
      );
    }

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.status(200).json(product);
  } catch (err) {
    res.status(500).json({ message: 'Failed to update product', error: err.message });
  }
};

// ─── DELETE /api/products/:id (Admin — soft delete) ──────────────────────────

exports.deleteProduct = async (req, res) => {
  try {
    let product = await CommercialProduct.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );

    if (!product) {
      product = await CommercialProduct.findOneAndUpdate(
        { id: req.params.id },
        { isActive: false },
        { new: true }
      );
    }

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.status(200).json({ message: 'Product removed', product });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete product', error: err.message });
  }
};
