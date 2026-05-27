const mongoose = require('mongoose');

const ThemePresetSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true
  },
  primaryColor: {
    type: String,
    required: true,
    default: '#8E248C'
  },
  secondaryColor: {
    type: String,
    required: true,
    default: '#E91E63'
  },
  accentColor: {
    type: String,
    default: '#FFC107'
  },
  isDarkDefault: {
    type: Boolean,
    default: false
  },
  borderRadius: {
    type: Number,
    default: 15
  },
  fontFamily: {
    type: String,
    default: 'Inter'
  },
  isActive: {
    type: Boolean,
    default: false
  }
}, { timestamps: true });

module.exports = mongoose.model('ThemePreset', ThemePresetSchema);
