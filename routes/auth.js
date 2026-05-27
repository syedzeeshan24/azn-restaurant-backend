const express = require('express');
const router = express.Router();
const { 
  registerUser, 
  loginUser, 
  getUserProfile, 
  toggleFavorite, 
  getUsers, 
  updateProfile, 
  createStaffUser, 
  updateStaffUser,
  updateAddresses,
  updatePayments,
  updateNotifications
} = require('../controllers/authController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/profile', protect, getUserProfile);
router.put('/profile', protect, updateProfile);
router.put('/profile/addresses', protect, updateAddresses);
router.put('/profile/payments', protect, updatePayments);
router.put('/profile/notifications', protect, updateNotifications);
router.post('/toggle-fav', protect, toggleFavorite);
router.get('/', getUsers); // For Admin /api/users
router.post('/staff', protect, adminOnly, createStaffUser);
router.put('/staff/:id', protect, adminOnly, updateStaffUser);

module.exports = router;
