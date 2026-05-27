const mongoose = require('mongoose');

const modifierOptionSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, default: 0 }
});

const modifierGroupSchema = new mongoose.Schema({
  name: { type: String, required: true }, // e.g. "Choose your drink"
  minSelection: { type: Number, default: 0 },
  maxSelection: { type: Number, default: 1 },
  options: [modifierOptionSchema]
});

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  category: {
    type: String,
    required: true,
  },
  imageUrl: {
    type: String,
    required: true,
  },
  isAvailable: {
    type: Boolean,
    default: true,
  },
  rating: {
    type: Number,
    default: 4.5
  },
  modifierGroups: [modifierGroupSchema]
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
