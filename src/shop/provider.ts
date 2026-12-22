import type { Ingredient } from "../domain/types.ts";

export interface ShopLine { item: Ingredient; url: string }

/**
 * Step 4: everything ASDA-specific stays behind this interface, so the approach
 * can change without touching the rest of the app. No provider ever checks out or pays.
 */
export interface ShopProvider {
  readonly name: string;
  prepare(items: Ingredient[]): Promise<ShopLine[]>;
}
