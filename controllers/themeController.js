const ThemePreset = require('../models/ThemePreset');
const Settings = require('../models/Settings');

exports.getAllPresets = async (req, res) => {
  try {
    const presets = await ThemePreset.find();
    res.json(presets);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.createPreset = async (req, res) => {
  try {
    const preset = new ThemePreset(req.body);
    await preset.save();
    res.status(201).json(preset);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.activatePreset = async (req, res) => {
  try {
    const presetId = req.params.id;
    
    // Deactivate all presets
    await ThemePreset.updateMany({}, { isActive: false });
    
    // Activate chosen preset
    const preset = await ThemePreset.findByIdAndUpdate(presetId, { isActive: true }, { new: true });
    
    if (!preset) return res.status(404).json({ message: 'Preset not found' });

    // Sync to global settings for mobile app consumption
    await Settings.findOneAndUpdate({}, {
      primaryColor: preset.primaryColor,
      secondaryColor: preset.secondaryColor,
      accentColor: preset.accentColor
    });

    res.json(preset);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.deletePreset = async (req, res) => {
  try {
    const preset = await ThemePreset.findById(req.params.id);
    if (preset.isActive) {
      return res.status(400).json({ message: 'Cannot delete an active preset' });
    }
    await ThemePreset.findByIdAndDelete(req.params.id);
    res.json({ message: 'Preset deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
