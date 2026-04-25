const Order = require('../models/Order');
const InventoryItem = require('../models/InventoryItem');

// POST /api/orders
const createOrder = async (req, res) => {
  try {
    const { items } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: 'Order must contain at least one item' });
    }

    const totalAmount = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

    // Auto-deduct inventory
    for (const item of items) {
      const inventoryItem = await InventoryItem.findOne({
        itemName: { $regex: new RegExp(`^${item.name}$`, 'i') },
      });
      if (inventoryItem) {
        inventoryItem.quantity = Math.max(0, inventoryItem.quantity - item.quantity);
        await inventoryItem.save();
      }
    }

    const order = await Order.create({
      items,
      totalAmount,
      status: 'Pending',
      createdBy: req.user._id,
    });

    await order.populate('createdBy', 'name email');
    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// GET /api/orders
const getOrders = async (req, res) => {
  try {
    let filter = {};
    // Staff can only see their own orders
    if (req.user.role === 'staff') {
      filter.createdBy = req.user._id;
    }

    const orders = await Order.find(filter)
      .populate('createdBy', 'name email')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// PUT /api/orders/:id/status
const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ['Pending', 'Preparing', 'Completed'];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: 'Invalid status value' });
    }

    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    order.status = status;
    await order.save();
    await order.populate('createdBy', 'name email');

    res.json(order);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = { createOrder, getOrders, updateOrderStatus };
