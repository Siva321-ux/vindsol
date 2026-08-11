/**
 * Product Controller
 *
 * CRUD operations for VindSol heat pump products.
 * Falls back to inline seed data when the MongoDB database is not connected
 * or the products collection is empty — so the frontend always has data.
 */

const mongoose = require('mongoose');
const Product  = require('../models/Product');

// ─── Inline seed data (mirrors frontend mockData.js) ─────────────────────────

const SEED_PRODUCTS = [
  {
    _id: 'p-001', name: 'VS Pro Inverter 24', description: 'High performance, ultra quiet and energy efficient for all your needs.',
    capacity: 62.96, capacityUnit: 'kW', cop: 5.86, energyEfficiency: '93.83',
    refrigerant: 'R32', ecoFriendly: true, badge: 'Best Match', badgeType: 'bestMatch',
    price: 450000, category: 'domestic', features: ['Best Efficiency', 'Lowest Operating Cost', 'Correct Heating Capacity', 'Lowest Noise Level'], isActive: true,
  },
  {
    _id: 'p-002', name: 'VS Inverter 20', description: 'Affordable, reliable and eco-friendly heating solution for every home.',
    capacity: 62.76, capacityUnit: 'kW', cop: 5.25, energyEfficiency: '90.21',
    refrigerant: 'R32', ecoFriendly: true, badge: 'Premium', badgeType: 'premium',
    price: 380000, category: 'domestic', features: ['High Efficiency', 'Quiet Operation'], isActive: true,
  },
  {
    _id: 'p-003', name: 'VS Eco 18', description: 'Great value eco-friendly option for residential use.',
    capacity: 61.82, capacityUnit: 'kW', cop: 4.85, energyEfficiency: '87.60',
    refrigerant: 'R32', ecoFriendly: true, badge: 'Value', badgeType: 'value',
    price: 290000, category: 'domestic', features: ['Affordable', 'Eco Friendly'], isActive: true,
  },
  {
    _id: 'p-004', name: 'VS Inverter 16', description: 'Reliable mid-range domestic heat pump.',
    capacity: 58.40, capacityUnit: 'kW', cop: 5.02, energyEfficiency: '88.50',
    refrigerant: 'R32', ecoFriendly: true, badge: null, badgeType: null,
    price: 320000, category: 'domestic', features: [], isActive: true,
  },
  {
    _id: 'p-005', name: 'VS Eco 15', description: 'Entry-level heat pump for small domestic applications.',
    capacity: 56.12, capacityUnit: 'kW', cop: 4.65, energyEfficiency: '85.20',
    refrigerant: 'R32', ecoFriendly: true, badge: null, badgeType: null,
    price: 250000, category: 'domestic', features: [], isActive: true,
  },
  {
    _id: 'p-006', name: 'VS Pro Inverter 30', description: 'High-capacity inverter for commercial installations.',
    capacity: 68.75, capacityUnit: 'kW', cop: 6.10, energyEfficiency: '95.40',
    refrigerant: 'R32', ecoFriendly: true, badge: null, badgeType: null,
    price: 520000, category: 'commercial', features: [], isActive: true,
  },
  {
    _id: 'p-007', name: 'VS Commercial 50', description: 'Industrial-grade performance for large-scale applications.',
    capacity: 120.0, capacityUnit: 'kW', cop: 5.80, energyEfficiency: '92.10',
    refrigerant: 'R32', ecoFriendly: true, badge: 'Premium', badgeType: 'premium',
    price: 850000, category: 'commercial', features: ['High Capacity', 'Commercial Grade'], isActive: true,
  },
  {
    _id: 'p-008', name: 'VS Solar Thermo 20', description: 'Solar-powered thermodynamic heat pump for zero emissions.',
    capacity: 45.00, capacityUnit: 'kW', cop: 5.10, energyEfficiency: '89.50',
    refrigerant: 'R32', ecoFriendly: true, badge: 'Eco', badgeType: 'value',
    price: 360000, category: 'solar', features: ['Solar Powered', 'Zero Emissions'], isActive: true,
  },
  {
    _id: 'p-009', name: 'VS Pool Heater 25', description: 'Pool-optimised heat pump with weather-resistant design.',
    capacity: 55.00, capacityUnit: 'kW', cop: 5.40, energyEfficiency: '91.20',
    refrigerant: 'R32', ecoFriendly: true, badge: 'Best Match', badgeType: 'bestMatch',
    price: 410000, category: 'swimming-pool', features: ['Pool Optimized', 'Weather Resistant'], isActive: true,
  },
];

// ─── GET /api/products ────────────────────────────────────────────────────────

exports.getProducts = async (req, res) => {
  try {
    const { category, search, minCapacity, maxCapacity, refrigerant } = req.query;

    let products = [];
    if (mongoose.connection.readyState === 1) {
      try {
        const query = { isActive: { $ne: false } };
        if (category)    query.category   = category;
        if (refrigerant) query.refrigerant = refrigerant;
        if (minCapacity || maxCapacity) {
          query.capacity = {};
          if (minCapacity) query.capacity.$gte = parseFloat(minCapacity);
          if (maxCapacity) query.capacity.$lte = parseFloat(maxCapacity);
        }
        products = await Product.find(query).sort({ cop: -1 });
      } catch (_dbErr) {
        // Fall back to seed data if query fails
      }
    }

    if (!products.length) {
      // Seed fallback — apply same filters
      products = SEED_PRODUCTS.filter((p) => {
        if (category    && p.category    !== category)    return false;
        if (refrigerant && p.refrigerant !== refrigerant) return false;
        if (minCapacity && p.capacity < parseFloat(minCapacity)) return false;
        if (maxCapacity && p.capacity > parseFloat(maxCapacity)) return false;
        return true;
      });
    }

    if (search) {
      const q = search.toLowerCase();
      products = products.filter(
        (p) => p.name.toLowerCase().includes(q) || (p.description || '').toLowerCase().includes(q)
      );
    }

    res.status(200).json({ count: products.length, products });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch products', error: err.message });
  }
};

// ─── GET /api/products/category/:category ────────────────────────────────────

exports.getProductsByCategory = async (req, res) => {
  try {
    const { category } = req.params;
    let products = [];

    if (mongoose.connection.readyState === 1) {
      try {
        products = await Product.find({ category, isActive: { $ne: false } }).sort({ cop: -1 });
      } catch (_dbErr) {
        // Fall back
      }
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

    if (mongoose.connection.readyState === 1) {
      try {
        product = await Product.findById(req.params.id);
      } catch (_castErr) {
        // req.params.id might be a custom seed ID like 'p-001'
      }
    }

    if (!product) {
      // Try seed fallback
      product = SEED_PRODUCTS.find((p) => p._id === req.params.id);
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
    const product = await Product.create(req.body);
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
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.status(200).json(product);
  } catch (err) {
    res.status(500).json({ message: 'Failed to update product', error: err.message });
  }
};

// ─── DELETE /api/products/:id (Admin) ────────────────────────────────────────

exports.deleteProduct = async (req, res) => {
  try {
    // Soft-delete by setting isActive = false
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.status(200).json({ message: 'Product removed', product });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete product', error: err.message });
  }
};
