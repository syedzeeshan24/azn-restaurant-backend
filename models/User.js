const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  phone: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    enum: ['customer', 'admin', 'rider'],
    default: 'customer',
  },
  avatar: {
    type: String,
    default: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop',
  },
  loyaltyPoints: {
    type: Number,
    default: 0,
  },
  savedAddresses: [{
    id: String,
    type: { type: String }, // e.g. "Home", "Office", "Studio"
    street: String,
    sub: String,
    isDefault: Boolean
  }],
  paymentMethods: [{
    id: String,
    type: { type: String }, // e.g. "Apple Pay", "Visa", "Mastercard"
    sub: String,
    icon: String,
    isDefault: Boolean
  }],
  notificationPreferences: {
    pushNotifications: { type: Boolean, default: true },
    emailAlerts: { type: Boolean, default: false },
    smsUpdates: { type: Boolean, default: true },
    orderTracking: { type: Boolean, default: true },
    eliteOffers: { type: Boolean, default: true }
  },
  favorites: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product'
  }]
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
