const express = require('express');
const router = express.Router();
const { getMenuItems, createMenuItem, updateMenuItem, deleteMenuItem } = require('../controllers/menuController');
const auth = require('../middleware/auth');
const authorize = require('../middleware/role');

router.get('/', auth, getMenuItems);
router.post('/', auth, authorize('admin'), createMenuItem);
router.put('/:id', auth, authorize('admin'), updateMenuItem);
router.delete('/:id', auth, authorize('admin'), deleteMenuItem);

module.exports = router;
