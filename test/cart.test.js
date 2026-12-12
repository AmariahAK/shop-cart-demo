import { test } from "node:test";
import assert from "node:assert/strict";
import { subtotal, cartTotal } from "../cart.js";

const items = [
  { name: "Mug", price: 12, qty: 2 },
  { name: "Notebook", price: 8, qty: 1 },
];

test("subtotal adds price times quantity", () => {
  assert.equal(subtotal(items), 32);
});

test("a 25% discount takes a quarter off", () => {
  assert.equal(cartTotal(items, 25), 24);
});
