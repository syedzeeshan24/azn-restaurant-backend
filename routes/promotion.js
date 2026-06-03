const express = require('express');
const router = express.Router();
const { createPromotion, getAllPromotions, getActivePromotions, deletePromotion } = require('../controllers/promotionController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.post('/', createPromotion);
router.get('/', getAllPromotions);
router.get('/active', getActivePromotions);
router.delete('/:id', deletePromotion);

module.exports = router;
