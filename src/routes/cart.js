const express = require('express');
const { applyCoupon } = require('../utils/discount');

const router = express.Router();

router.post('/checkout', (req, res) => {
  const { userId, couponCode, subtotal } = req.body;

  // Intentional bug: no try/catch or null check; null couponCode causes an unhandled error
  const total = applyCoupon(couponCode, subtotal);

  res.status(200).json({ userId, total });
});

module.exports = router;
