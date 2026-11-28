const test = require("node:test");
const assert = require("node:assert/strict");
const orders = require("../src/orders");

test("lineTotal multiplies price by quantity", () => {
  assert.equal(orders.lineTotal(2500, 4), 10400);
  assert.equal(orders.lineTotal(1999, 0), 0);
});

test("orderTotal applies the discount, then tax", () => {
  assert.equal(orders.orderTotal([[2500, 4], [1000, 1]], 10), 11682);
});

test("shipping is free from the threshold", () => {
  assert.equal(orders.shipping(50000), 0);
  assert.equal(orders.shipping(49999), 4900);
});
