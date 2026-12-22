# ASDA integration

**Status:** open. Search links are the baseline; basket filling is undecided.

As of December 2026 we found no official public ASDA API. That comes from third-party
data providers, not from ASDA itself, so asking ASDA is part of the spike.

| Route | For | Against |
| --- | --- | --- |
| Search links | Simple, no login needed | She adds each item herself |
| Paid middleman, e.g. [Pepesto](https://www.pepesto.com/supermarkets/asda/) | Advertises pre-filled ASDA baskets | Unofficial, costs money, untested |
| Browser automation in her own session | Fills her real basket | Breaks when the site changes; terms need checking |
| Existing app, e.g. [Mealia](https://mealia.com/uk/guides/meal-planning-app-asda) | Already advertises ASDA baskets | Not ours; no spoken kitchen check seen |

## Spike questions
1. Does the search URL in `.env.example` work, including in the ASDA phone app? **Not yet verified.**
2. Do ASDA's terms allow the route?
3. For 20 of her usual items, how many match the right product and size?
4. What happens when an item is out of stock?
5. What does it cost per weekly shop?

## Limits
- No storing her ASDA password.
- No getting round bot checks.
- No automated checkout or payment.

## Decision
_To be filled in after the spike._
