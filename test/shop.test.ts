import { test } from "node:test";
import assert from "node:assert/strict";
import { ingredientsFor } from "../src/domain/ingredients.ts";
import { gaps } from "../src/domain/kitchen.ts";
import { searchLinks } from "../src/shop/searchLinks.ts";
import type { Recipe } from "../src/domain/types.ts";

const onions = (quantity: number) => ({ name: "Onions", quantity, unit: "each" as const, area: "cupboard" as const });
const recipes: Recipe[] = [
  { id: "a", name: "A", serves: 4, ingredients: [onions(2)] },
  { id: "b", name: "B", serves: 2, ingredients: [{ ...onions(1), name: "onions" }] },
];

test("scales servings and merges duplicates", () => {
  const list = ingredientsFor([{ recipeId: "a", servings: 6 }, { recipeId: "b", servings: 4 }], recipes);
  assert.deepEqual(list, [onions(5)]);
});
test("rejects unknown recipes and zero servings", () => {
  assert.throws(() => ingredientsFor([{ recipeId: "x", servings: 1 }], recipes), /Unknown recipe/);
  assert.throws(() => ingredientsFor([{ recipeId: "a", servings: 0 }], recipes), /Servings/);
});
test("buys only the gap, rounded up", () => {
  assert.equal(gaps([onions(5)], [{ name: "onions", quantity: 2, unit: "each" }])[0]?.quantity, 3);
  assert.equal(gaps([onions(1.5)], [])[0]?.quantity, 2);
  assert.deepEqual(gaps([onions(2)], [{ name: "Onions", quantity: 9, unit: "each" }]), []);
});
test("builds an encoded search link per item", async () => {
  const [line] = await searchLinks("https://shop.test/{query}").prepare([{ ...onions(1), name: "Salt & pepper" }]);
  assert.equal(line?.url, "https://shop.test/Salt%20%26%20pepper");
});
