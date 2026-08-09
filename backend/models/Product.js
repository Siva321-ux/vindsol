const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'Product category is required'],
      trim: true,
    },
    capacity: {
      type: Number,
    },
    capacityUnit: {
      type: String,
      default: 'kW',
    },
    cop: {
      type: Number, // Coefficient of Performance
    },
    energyEfficiency: {
      type: String,
    },
    refrigerant: {
      type: String,
    },
    ecoFriendly: {
      type: Boolean,
      default: true,
    },
    price: {
      type: Number,
      required: [true, 'Product price is required'],
    },
    image: {
      type: String,
    },
    features: {
      type: [String],
      default: [],
    },
    badge: {
      type: String,
    },
    badgeType: {
      type: String,
    },
    specifications: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Product', productSchema);
