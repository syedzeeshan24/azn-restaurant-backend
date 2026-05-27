const mongoose = require('mongoose');

const settingsSchema = new mongoose.Schema({
  deliveryFee: {
    type: Number,
    default: 5.0
  },
  vatPercentage: {
    type: Number,
    default: 10
  },
  // Theme Settings
  primaryColor: {
    type: String,
    default: '#8E248C'
  },
  secondaryColor: {
    type: String,
    default: '#E91E63'
  },
  accentColor: {
    type: String,
    default: '#FFC107'
  },
  isMaintenanceMode: {
    type: Boolean,
    default: false
  },
  termsAndConditions: {
    type: String,
    default: 'Default terms and conditions content.'
  },
  trackOrderInfo: {
    type: String,
    default: 'Track your order live here.'
  },
  contactEmail: {
    type: String,
    default: 'contact@aznfoods.com'
  },
  contactPhone: {
    type: String,
    default: '+92 300 1234567'
  },
  currencySymbol: {
    type: String,
    default: 'Rs.'
  }
}, { timestamps: true });

module.exports = mongoose.model('Settings', settingsSchema);
