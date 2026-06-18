const express = require('express');
const router = express.Router();
const {
  getDashboardStats,
  getAllProperties,
  approveProperty,
  rejectProperty,
  getAllUsers,
  deleteUser
} = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/authMiddleware');

// Protect all admin routes and ensure admin role
router.use(protect);
router.use(authorize('admin'));

router.route('/stats').get(getDashboardStats);

router.route('/properties').get(getAllProperties);
router.route('/properties/:id/approve').patch(approveProperty);
router.route('/properties/:id/reject').patch(rejectProperty);

router.route('/users').get(getAllUsers);
router.route('/users/:id').delete(deleteUser);

module.exports = router;
