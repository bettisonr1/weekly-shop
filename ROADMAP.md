# Roadmap

Phases 1-4 match the four steps Mum goes through. The ASDA integration is the biggest
risk, so its spike (4b) runs alongside phase 1 instead of waiting until the end.

## 0. Foundations
- [x] Skeleton, sample recipes, tested quantity logic, typed walkthrough
- [ ] Find out whether she orders online or shops in store
- [ ] Choose hosting, a database and a simple sign-in

## 1. Meals
- [ ] Dictate meals on her phone, with typing as a fallback
- [ ] Turn the transcript into meals, days and servings
- [ ] Read the plan back for her to confirm
- [ ] Suggest old favourites when she is stuck

**Done when:** she can plan a week by voice without help.

## 2. Ingredients
- [x] Scale to servings and merge duplicates
- [ ] Add and edit her own recipes
- [ ] AI drafts an unknown recipe once; she corrects it before it is saved
- [ ] Handle mixed units (tins, packs, tbsp)

**Done when:** a normal week's list needs no manual fixes.

## 3. Kitchen check
- [x] Group by fridge, freezer and cupboard, and work out the gaps
- [ ] Ask item by item, and understand answers like "got two" or "plenty"
- [ ] Ask about staples such as milk and loo roll
- [ ] Pause and resume part-way round the kitchen

**Done when:** she can do it one-handed while walking round.

## 4. Shop (highest risk)
### 4a. Baseline: search links
- [x] One ASDA search link per item
- [ ] Check the link format on her phone
- [ ] Remember her usual product for each item

### 4b. Spike: can we fill the basket? (two evenings at most, alongside phase 1)
- [ ] Compare the routes in [docs/asda-integration.md](docs/asda-integration.md)
- [ ] Record a go / no-go decision there

### 4c. Basket filling (only if 4b is a go)
- [ ] Add a second `ShopProvider`, falling back to search links if it fails
- [ ] Show substitutions and unmatched items clearly
- [ ] She reviews and pays in ASDA

**Done when:** the shop is faster than how she does it now, even with 4a alone.
