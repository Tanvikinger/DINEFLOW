const express = require('express');
const router = express.Router();
const { getInventory, createInventoryItem, updateInventoryItem, deleteInventoryItem } = require('../controllers/inventoryController');
const auth = require('../middleware/auth');
const authorize = require('../middleware/role');

router.get('/', auth, authorize('admin'), getInventory);
router.post('/', auth, authorize('admin'), createInventoryItem);
router.put('/:id', auth, authorize('admin'), updateInventoryItem);
router.delete('/:id', auth, authorize('admin'), deleteInventoryItem);

module.exports = router;
