const Promotion = require('../models/Promotion');

// @desc    Create/Broadcast new promotion
// @route   POST /api/promotions
// @access  Private/Admin
exports.createPromotion = async (req, res) => {
  try {
    const { title, message, type, image } = req.body;
    const promotion = new Promotion({ title, message, type, image });
    const createdPromotion = await promotion.save();
    res.status(201).json(createdPromotion);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all promotions (Admin)
// @route   GET /api/promotions
// @access  Private/Admin
exports.getAllPromotions = async (req, res) => {
  try {
    const promotions = await Promotion.find({}).sort({ createdAt: -1 });
    res.json(promotions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get active promotions (Mobile)
// @route   GET /api/promotions/active
// @access  Public
exports.getActivePromotions = async (req, res) => {
  try {
    const promotions = await Promotion.find({ isActive: true }).sort({ createdAt: -1 });
    res.json(promotions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
