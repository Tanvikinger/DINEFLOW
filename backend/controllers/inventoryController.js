const InventoryItem = require('../models/InventoryItem');

// GET /api/inventory
const getInventory = async (req, res) => {
  try {
    const items = await InventoryItem.find().sort({ itemName: 1 });
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// POST /api/inventory
const createInventoryItem = async (req, res) => {
  try {
    const { itemName, quantity, threshold } = req.body;

    if (!itemName || quantity === undefined || threshold === undefined) {
      return res.status(400).json({ message: 'Item name, quantity, and threshold are required' });
    }

    const exists = await InventoryItem.findOne({ itemName: { $regex: new RegExp(`^${itemName}$`, 'i') } });
    if (exists) {
      return res.status(400).json({ message: 'Inventory item already exists' });
    }

    const item = await InventoryItem.create({ itemName, quantity, threshold });
    res.status(201).json(item);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// PUT /api/inventory/:id
const updateInventoryItem = async (req, res) => {
  try {
    const item = await InventoryItem.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!item) {
      return res.status(404).json({ message: 'Inventory item not found' });
    }

    res.json(item);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// DELETE /api/inventory/:id
const deleteInventoryItem = async (req, res) => {
  try {
    const item = await InventoryItem.findByIdAndDelete(req.params.id);

    if (!item) {
      return res.status(404).json({ message: 'Inventory item not found' });
    }

    res.json({ message: 'Inventory item deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = { getInventory, createInventoryItem, updateInventoryItem, deleteInventoryItem };
