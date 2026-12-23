import { test } from "node:test";
import assert from "node:assert/strict";
import { createProduct } from "../src/validators/products.validator.js";

test("rejects a negative price", () => {
  assert.equal(createProduct.safeParse({ name: "Mug", price_cents: -1 }).success, false);
});
