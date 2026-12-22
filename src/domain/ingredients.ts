import type { Ingredient, PlannedMeal, Recipe } from "./types.ts";

export const itemKey = (i: { name: string; unit: string }) =>
  `${i.name.trim().toLowerCase()}|${i.unit}`;

/** Step 2: scale each recipe to its servings and merge duplicates. Plain code, no AI. */
export function ingredientsFor(meals: PlannedMeal[], recipes: Recipe[]): Ingredient[] {
  const byId = new Map(recipes.map((r) => [r.id, r]));
  const merged = new Map<string, Ingredient>();
  for (const meal of meals) {
    const recipe = byId.get(meal.recipeId);
    if (!recipe) throw new Error(`Unknown recipe: ${meal.recipeId}`);
    if (!(meal.servings > 0)) throw new Error("Servings must be more than zero");
    for (const ing of recipe.ingredients) {
      const quantity = (ing.quantity * meal.servings) / recipe.serves;
      const seen = merged.get(itemKey(ing));
      if (seen) seen.quantity += quantity;
      else merged.set(itemKey(ing), { ...ing, quantity });
    }
  }
  return [...merged.values()];
}
