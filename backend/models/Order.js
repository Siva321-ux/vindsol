const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema(
  {
    orderId: {
      type: String,
      required: true,
      unique: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: false,
    },
    product: {
      type: String,
      required: true,
    },
    model: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      default: 'COMMERCIAL',
    },
    price: {
      type: String,
      required: true,
    },
    capacity: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ['Confirmed & Processing', 'Dispatched', 'Out for Installation', 'Delivered', 'Cancelled'],
      default: 'Confirmed & Processing',
    },
    paymentMethod: {
      type: String,
      default: 'UPI',
    },
    address: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
    },
    items: [
      {
        productName: String,
        quantity: Number,
        unitPrice: String,
      },
    ],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Order', orderSchema);
