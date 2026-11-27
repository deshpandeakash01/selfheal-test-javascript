const test = require("node:test");
const assert = require("node:assert/strict");
const shop = require("../src/shop");

test("addTax adds the default rate", () => {
  assert.equal(shop.addTax(10000), 11800);
});

test("addTax uses the given rate", () => {
  assert.equal(shop.addTax(10000, 5), 10500);
});

test("applyDiscount takes the percentage off", () => {
  assert.equal(shop.applyDiscount(10000, 10), 9000);
  assert.equal(shop.applyDiscount(10000, 0), 10000);
});
