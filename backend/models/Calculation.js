const mongoose = require('mongoose');

const calculationSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  calculatorType: {
    type: String,
    enum: ['domestic', 'swimming-pool', 'commercial', 'thermodynamic', 'custom'],
    required: [true, 'Calculator type is required'],
  },
  inputs: {
    type: mongoose.Schema.Types.Mixed,
    required: true,
  },
  result: {
    requiredCapacity: {
      type: Number,
      required: true,
    },
    unit: {
      type: String,
      default: 'kW',
    },
  },
  recommendedProducts: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
    },
  ],
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Calculation', calculationSchema);
