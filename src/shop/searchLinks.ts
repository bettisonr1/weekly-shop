import type { ShopProvider } from "./provider.ts";

/** Baseline: one search link per item, which she taps and adds herself. */
export function searchLinks(template: string): ShopProvider {
  if (!template.includes("{query}")) throw new Error("Search URL must contain {query}");
  return {
    name: "search-links",
    prepare: async (items) =>
      items.map((item) => ({ item, url: template.replace("{query}", encodeURIComponent(item.name)) })),
  };
}
