function applyCoupon(couponCode, subtotal = 100) {
  // Intentional bug: no null/undefined check before calling toUpperCase()
  const code = couponCode.toUpperCase();

  if (code === 'SAVE10') {
    return subtotal * 0.9;
  }

  return subtotal;
}

function calculateShipping(weightKg) {
  if (weightKg <= 0) {
    throw new RangeError('weightKg must be positive');
  }

  return weightKg * 5;
}

module.exports = { applyCoupon, calculateShipping };
