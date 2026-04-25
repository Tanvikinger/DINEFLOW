const Order = require('../models/Order');
const MenuItem = require('../models/MenuItem');
const InventoryItem = require('../models/InventoryItem');
const User = require('../models/User');

// GET /api/dashboard/admin
const getAdminStats = async (req, res) => {
  try {
    const totalOrders = await Order.countDocuments();
    const pendingOrders = await Order.countDocuments({ status: 'Pending' });
    const preparingOrders = await Order.countDocuments({ status: 'Preparing' });
    const completedOrders = await Order.countDocuments({ status: 'Completed' });
    const totalMenuItems = await MenuItem.countDocuments();
    const totalStaff = await User.countDocuments({ role: 'staff' });

    const lowStockItems = await InventoryItem.find({
      $expr: { $lte: ['$quantity', '$threshold'] },
    });

    const recentOrders = await Order.find()
      .populate('createdBy', 'name')
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      totalOrders,
      pendingOrders,
      preparingOrders,
      completedOrders,
      totalMenuItems,
      totalStaff,
      lowStockCount: lowStockItems.length,
      lowStockItems,
      recentOrders,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// GET /api/dashboard/staff
const getStaffStats = async (req, res) => {
  try {
    const myOrders = await Order.countDocuments({ createdBy: req.user._id });
    const myPending = await Order.countDocuments({ createdBy: req.user._id, status: 'Pending' });
    const myCompleted = await Order.countDocuments({ createdBy: req.user._id, status: 'Completed' });
    const totalMenuItems = await MenuItem.countDocuments({ availability: true });

    const recentOrders = await Order.find({ createdBy: req.user._id })
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      myOrders,
      myPending,
      myCompleted,
      totalMenuItems,
      recentOrders,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = { getAdminStats, getStaffStats };
