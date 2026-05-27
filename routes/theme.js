const express = require('express');
const router = express.Router();
const themeController = require('../controllers/themeController');

router.get('/presets', themeController.getAllPresets);
router.post('/presets', themeController.createPreset);
router.put('/presets/:id/activate', themeController.activatePreset);
router.delete('/presets/:id', themeController.deletePreset);

module.exports = router;
