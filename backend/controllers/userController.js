/**
 * User Controller
 *
 * Handles user registration, authentication, profile management,
 * and saved products list. Uses bcryptjs for password hashing
 * and jsonwebtoken for JWT issuance.
 *
 * All handlers are ready to use — connect MongoDB and set JWT_SECRET
 * in your .env file to activate.
 */

const User    = require('../models/User');
const bcrypt  = require('bcryptjs');
const jwt     = require('jsonwebtoken');

// ─── Helper ───────────────────────────────────────────────────────────────────

const signToken = (userId) => {
  const secret = process.env.JWT_SECRET || 'dev_secret_change_in_production';
  return jwt.sign({ id: userId }, secret, { expiresIn: '30d' });
};

const sanitizeUser = (user) => ({
  _id:           user._id,
  name:          user.name,
  email:         user.email,
  phone:         user.phone,
  company:       user.company,
  address:       user.address,
  avatar:        user.avatar,
  role:          user.role,
  savedProducts: user.savedProducts,
});

// ─── POST /api/users/register ─────────────────────────────────────────────────

exports.register = async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'name, email, and password are required' });
    }

    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) {
      return res.status(409).json({ message: 'An account with this email already exists' });
    }

    const salt           = await bcrypt.genSalt(12);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({
      name,
      email:    email.toLowerCase(),
      password: hashedPassword,
      phone,
    });

    const token = signToken(user._id);
    res.status(201).json({ token, user: sanitizeUser(user) });
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ message: err.message });
    }
    res.status(500).json({ message: 'Registration failed', error: err.message });
  }
};

// ─── POST /api/users/login ────────────────────────────────────────────────────

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'email and password are required' });
    }

    const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const token = signToken(user._id);
    res.status(200).json({ token, user: sanitizeUser(user) });
  } catch (err) {
    res.status(500).json({ message: 'Login failed', error: err.message });
  }
};

// ─── GET /api/users/profile ───────────────────────────────────────────────────

exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
      .populate('savedProducts', 'name capacity cop price category badge');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.status(200).json(sanitizeUser(user));
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch profile', error: err.message });
  }
};

// ─── PUT /api/users/profile ───────────────────────────────────────────────────

exports.updateProfile = async (req, res) => {
  try {
    const { name, phone, company, address, avatar } = req.body;
    const updates = {};

    if (name)    updates.name    = name;
    if (phone)   updates.phone   = phone;
    if (company) updates.company = company;
    if (address) updates.address = address;
    if (avatar)  updates.avatar  = avatar;

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { $set: updates },
      { new: true, runValidators: true }
    ).populate('savedProducts', 'name capacity cop price category badge');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.status(200).json(sanitizeUser(user));
  } catch (err) {
    res.status(500).json({ message: 'Failed to update profile', error: err.message });
  }
};

// ─── POST /api/users/saved/:productId ────────────────────────────────────────

exports.saveProduct = async (req, res) => {
  try {
    const { productId } = req.params;

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { $addToSet: { savedProducts: productId } }, // addToSet avoids duplicates
      { new: true }
    ).populate('savedProducts', 'name capacity cop price category badge');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.status(200).json({ message: 'Product saved', savedProducts: user.savedProducts });
  } catch (err) {
    res.status(500).json({ message: 'Failed to save product', error: err.message });
  }
};

// ─── DELETE /api/users/saved/:productId ──────────────────────────────────────

exports.unsaveProduct = async (req, res) => {
  try {
    const { productId } = req.params;

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { $pull: { savedProducts: productId } },
      { new: true }
    ).populate('savedProducts', 'name capacity cop price category badge');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.status(200).json({ message: 'Product removed from saved', savedProducts: user.savedProducts });
  } catch (err) {
    res.status(500).json({ message: 'Failed to remove saved product', error: err.message });
  }
};
