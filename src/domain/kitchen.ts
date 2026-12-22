import { itemKey } from "./ingredients.ts";
import type { Ingredient, Stock } from "./types.ts";

/** Step 3: take away what is in the kitchen, leaving only what to buy (rounded up). */
export function gaps(needed: Ingredient[], stock: Stock[]): Ingredient[] {
  const have = new Map<string, number>();
  for (const s of stock) have.set(itemKey(s), (have.get(itemKey(s)) ?? 0) + s.quantity);
  return needed
    .map((n) => ({ ...n, quantity: Math.ceil(n.quantity - (have.get(itemKey(n)) ?? 0) - 1e-9) }))
    .filter((n) => n.quantity > 0);
}
