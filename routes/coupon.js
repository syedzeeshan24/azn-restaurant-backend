const express = require('express');
const router = express.Router();
const { getCoupons, createCoupon, deleteCoupon, validateCoupon } = require('../controllers/couponController');

router.route('/')
  .get(getCoupons)
  .post(createCoupon);

router.route('/:id')
  .delete(deleteCoupon);

router.post('/validate', validateCoupon);

module.exports = router;
