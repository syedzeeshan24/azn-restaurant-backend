const express = require('express');
const router = express.Router();
const {
  addOrderItems,
  getOrderById,
  updateOrderStatus,
  getMyOrders,
  getOrders,
} = require('../controllers/orderController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

// Order Management Routes
router.route('/')
  .post(protect, addOrderItems) // Users must be logged in to order
  .get(getOrders);              // Admin fetch (temporarily public for development sync)

router.route('/myorders').get(protect, getMyOrders);

router.route('/:id').get(getOrderById);
router.route('/:id/status').put(updateOrderStatus); // Admin update (temporarily public for development sync)

module.exports = router;
