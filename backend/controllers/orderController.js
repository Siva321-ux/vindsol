const Order = require('../models/Order');

/**
 * @desc    Create a new order in MongoDB
 * @route   POST /api/orders
 * @access  Public / Optional Auth
 */
exports.createOrder = async (req, res) => {
  try {
    const {
      id,
      orderId,
      product,
      model,
      category,
      price,
      capacity,
      status,
      paymentMethod,
      address,
      phone,
      items,
    } = req.body;

    const finalOrderId = orderId || id || `VND-2026-${Math.floor(100 + Math.random() * 900)}`;

    const newOrder = await Order.create({
      orderId: finalOrderId,
      user: req.user ? req.user._id : null,
      product: product || 'VCHP Commercial Heat Pump',
      model: model || product || 'VCHP-1720',
      category: category || 'COMMERCIAL',
      price: price || '₹3,95,300',
      capacity: capacity || '20 kW',
      status: status || 'Confirmed & Processing',
      paymentMethod: paymentMethod || 'UPI',
      address: address || 'Peenya Industrial Area, Bengaluru',
      phone: phone || '',
      items: items || [],
    });

    res.status(201).json({
      success: true,
      message: 'Order placed and saved to database',
      order: newOrder,
    });
  } catch (error) {
    console.error('[OrderController] createOrder error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * @desc    Get orders for current user or all recent orders
 * @route   GET /api/orders
 * @access  Public / Auth
 */
exports.getMyOrders = async (req, res) => {
  try {
    let query = {};
    if (req.user) {
      query = { $or: [{ user: req.user._id }, { user: null }] };
    }
    const orders = await Order.find(query).sort({ createdAt: -1 });
    res.json({ success: true, count: orders.length, orders });
  } catch (error) {
    console.error('[OrderController] getMyOrders error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * @desc    Get order by orderId
 * @route   GET /api/orders/:id
 * @access  Public
 */
exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findOne({
      $or: [{ orderId: req.params.id }, { _id: req.params.id }],
    });
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }
    res.json({ success: true, order });
  } catch (error) {
    console.error('[OrderController] getOrderById error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};
