export type Unit = "each" | "g" | "ml";
export type Area = "fridge" | "freezer" | "cupboard";

export interface Ingredient { name: string; quantity: number; unit: Unit; area: Area }
export interface Recipe { id: string; name: string; serves: number; ingredients: Ingredient[] }
export interface PlannedMeal { recipeId: string; servings: number; day?: string }
/** What is already in the kitchen, in the same unit as the ingredient needed. */
export interface Stock { name: string; quantity: number; unit: Unit }
