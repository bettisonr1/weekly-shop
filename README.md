# Weekly shop

Helps Mum write her weekly food shop by talking to it.

1. **Meals**: she says what she wants to cook.
2. **Ingredients**: the app scales her recipes and merges duplicates.
3. **Kitchen check**: it asks what she already has, area by area.
4. **Shop**: only the gaps go to ASDA. She reviews the basket and pays herself.

See [ROADMAP.md](ROADMAP.md) for the plan and [docs/asda-integration.md](docs/asda-integration.md) for the riskiest part.

## Run it

Needs Node 22.18 or later. There are no packages to install.

```sh
cp .env.example .env
npm start    # http://localhost:3000
npm test
```

## What works today

A typed, local walkthrough of all four steps, using two sample recipes and ASDA search links.
Not built yet: voice, AI, saved data, sign-in and basket filling.

## Layout

| Path | Purpose |
| --- | --- |
| `src/domain` | Quantities, merging and gaps. Plain, tested code |
| `src/ai` | Interface for turning speech into structured data |
| `src/shop` | ASDA, behind a swappable interface |
| `public` | Phone-first web page |
| `data` | Sample recipes |

## Ground rules

- AI interprets words; code does the sums.
- Never store her ASDA password, and never check out for her.
