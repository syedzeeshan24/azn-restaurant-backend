const express = require('express');
const router = express.Router();
const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
} = require('../controllers/productController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.route('/')
  .get(getProducts)
  .post(createProduct); // Temporarily public for easier menu setup

router.route('/:id')
  .get(getProductById)
  .put(updateProduct) // Temporarily public for easier menu setup
  .delete(deleteProduct); // Temporarily public for easier menu setup

module.exports = router;
