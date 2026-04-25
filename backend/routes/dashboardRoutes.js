const express = require('express');
const router = express.Router();
const { getAdminStats, getStaffStats } = require('../controllers/dashboardController');
const auth = require('../middleware/auth');
const authorize = require('../middleware/role');

router.get('/admin', auth, authorize('admin'), getAdminStats);
router.get('/staff', auth, authorize('staff'), getStaffStats);

module.exports = router;
