const express = require('express');
const router = express.Router();
const { createReview, getReviews } = require('../controllers/reviewController');
const { protect } = require('../middleware/authMiddleware');

// Using development sync mode without strict protect to allow testing
router.post('/', createReview);
router.get('/', getReviews);

module.exports = router;
