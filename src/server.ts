import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { ingredientsFor } from "./domain/ingredients.ts";
import { gaps } from "./domain/kitchen.ts";
import { searchLinks } from "./shop/searchLinks.ts";
import type { Recipe } from "./domain/types.ts";

if (existsSync(".env")) process.loadEnvFile(".env");
const root = new URL("../", import.meta.url);
const recipes: Recipe[] = JSON.parse(await readFile(new URL("data/recipes.json", root), "utf8"));
const shop = searchLinks(process.env.ASDA_SEARCH_URL ?? "https://www.asda.com/groceries/search/{query}");
const port = Number(process.env.PORT ?? 3000);

createServer(async (req, res) => {
  const json = (status: number, body: unknown) =>
    res.writeHead(status, { "content-type": "application/json" }).end(JSON.stringify(body));
  const body = async () => {
    let raw = "";
    for await (const chunk of req) {
      raw += chunk;
      if (raw.length > 100_000) throw new Error("Request too large");
    }
    return JSON.parse(raw);
  };
  try {
    const route = `${req.method} ${req.url}`;
    if (route === "GET /") {
      res.writeHead(200, { "content-type": "text/html; charset=utf-8" })
        .end(await readFile(new URL("public/index.html", root)));
    } else if (route === "GET /api/recipes") json(200, recipes);
    else if (route === "POST /api/ingredients") json(200, ingredientsFor((await body()).meals, recipes));
    else if (route === "POST /api/shop") {
      const { meals, stock } = await body();
      json(200, await shop.prepare(gaps(ingredientsFor(meals, recipes), stock)));
    } else json(404, { error: "Not found" });
  } catch (e) {
    json(400, { error: e instanceof Error ? e.message : "Bad request" });
  }
// Local only: there is no sign-in yet (roadmap phase 0).
}).listen(port, "127.0.0.1", () => console.log(`http://localhost:${port}`));
