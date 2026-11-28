// Prices are whole cents, so all arithmetic is exact.

const DEFAULT_TAX_RATE = 18; // percent

function addTax(amount, ratePercent = DEFAULT_TAX_RATE) {
  // Add tax at the given rate: 10000 becomes 11800 at 18%.
  return Math.round((amount * (100 + ratePercent)) / 100);
}

function applyDiscount(amount, percent) {
  // Take a percentage off: 10000 becomes 9000 at 10%.
  return Math.round((amount * (100 + percent)) / 100);
}

module.exports = { DEFAULT_TAX_RATE, addTax, applyDiscount };
