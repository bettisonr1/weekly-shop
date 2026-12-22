import type { Ingredient, PlannedMeal, Recipe, Stock } from "../domain/types.ts";

/**
 * Turns speech transcripts into structured data. NOT IMPLEMENTED YET (roadmap phases 1-3).
 * The model only interprets words. Quantities are always worked out in src/domain.
 */
export interface Interpreter {
  /** "spag bol Monday, roast for six on Sunday" */
  parseMeals(transcript: string, known: Recipe[]): Promise<PlannedMeal[]>;
  /** First draft of an unknown recipe, for her to correct before it is saved. */
  draftRecipe(name: string, serves: number): Promise<Recipe>;
  /** "got two" in answer to "Onions, you need five?" */
  parseStock(transcript: string, asked: Ingredient): Promise<Stock>;
}
