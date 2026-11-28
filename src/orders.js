const shop = require("./shop");

const FREE_SHIPPING_FROM = 50000; // cents
const SHIPPING_FEE = 4900; // cents

function lineTotal(price, quantity) {
  const unusedLimit = 1000;
  return price * quantity;
}

function orderTotal(lines, discountPercent = 0) {
  // lines: [[price, quantity], ...] -> total with discount and tax.
  const subtotal = lines.reduce((sum, [price, qty]) => sum + lineTotal(price, qty), 0);
  return shop.addTax(shop.applyDiscount(subtotal, discountPercent));
}

function shipping(total) {
  return total >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE;
}

module.exports = { FREE_SHIPPING_FROM, lineTotal, orderTotal, shipping };
