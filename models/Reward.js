const mongoose = require('mongoose');

const rewardSchema = new mongoose.Schema({
  title: { type: String, required: true }, // e.g., "Free Zinger Burger"
  description: { type: String, required: true },
  pointsRequired: { type: Number, required: true },
  isActive: { type: Boolean, default: true },
  rewardProductId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Product' // The actual product they get for free
  }
}, { timestamps: true });

module.exports = mongoose.model('Reward', rewardSchema);
