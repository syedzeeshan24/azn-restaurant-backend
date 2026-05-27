const mongoose = require('mongoose');

const couponSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true },
  discount: { type: String, required: true },
  type: { type: String, enum: ['Percentage', 'Fixed Amount', 'Product'], default: 'Percentage' },
  expiry: { type: Date, required: true },
  usageLimit: { type: String, default: '∞' },
  status: { type: String, enum: ['Active', 'Expired'], default: 'Active' }
}, { timestamps: true });

module.exports = mongoose.model('Coupon', couponSchema);
