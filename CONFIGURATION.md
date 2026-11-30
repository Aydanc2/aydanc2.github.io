# Configuration reference

All five JSON files are required. Arrays can be reordered directly; numeric `order` overrides array order (lower first; ties preserve file order). IDs use lowercase letters, digits and hyphens, up to 80 characters, and must be unique within each file. Required text is nonempty, at most 2000 characters. Optional text defaults to empty unless specified. Unknown fields are ignored, enabling future metadata extensions; check spelling carefully. Every rarity must have at least one item. Use valid six-digit hex colours. Each list is capped at 5000 entries.

## rarities.json

```json
[
  {"id":"common","name":"Common","colour":"#B8D4DB","remainder":true,"order":0},
  {"id":"rare","name":"Rare","colour":"#65AAFF","numerator":1,"denominator":"1000000","order":1,"celebrate":true}
]
```

Each tier has required `id`, `name`, `colour`, and either `denominator` or `remainder: true`. Optional `numerator` defaults to 1, `description` defaults to empty, `order` defaults to 0, and `celebrate` defaults to false. The fraction numerator/denominator is the **unconditional chance of drawing the tier**. Use positive decimal strings for large values (up to 40 digits), or safe JSON integers. The exact combined denominator is limited to 4096 bits. Use exactly one remainder tier to absorb the unassigned probability, or explicitly make the sum exactly one. A remainder must be strictly positive. Do not give the remainder a numerator or denominator (they are ignored). Rarity names and order do not influence draw probabilities.

Examples: denominator `1000000` = 1 in a million, `1000000000` = 1 in a billion, `1000000000000` = 1 in a trillion. For a 25% chance set numerator 1 and denominator 4. For 3%, numerator 3 and denominator 100.

## items.json

```json
[
  {"id":"my-item","name":"My item","rarity":"rare","category":"engineering","description":"An unusual specimen.","image":"assets/items/my-item.webp","weight":3,"order":0,"featured":true,"collections":["first-expedition"],"metadata":{"Creator":"LARPSoc","Season":"1"}}
]
```

Required: `id`, `name`, `rarity`, `category`. Optional: `description`, `image` (empty shows a diamond), `weight` (positive integer or decimal string, default 1), `order` (0), `featured` (false), `collections` (array of collection IDs, default empty), `metadata` (object of nonempty text keys and values, default empty). Images must be local files under `assets/` with png, jpg, jpeg, webp, avif, svg or gif extensions. Broken images display a fallback; deployment tests reject referenced files that are missing.

### Exact item probability

The engine selects a tier, then an item using relative weights within that tier. Therefore

`P(item) = P(tier) × item weight / sum of weights in that tier`.

For a 1-in-100 tier containing items of weights 3 and 1, the item probabilities are 3/400 and 1/400. To achieve exact unconditional probabilities of 1/1000 and 1/2000 for two items in one tier, set the tier probability to 3/2000 and weights to 2 and 1. To directly assign an arbitrary probability to a single item, place it in its own tier with weight 1. Item weights are not global probabilities. Adding an item changes the relative chances of other items in its tier, not the tier probability. Use this deliberately.

BigInt rational arithmetic reduces all fractions and checks the total exactly. Web Crypto samples an integer uniformly using rejection sampling, not modulo. Displayed percentages truncate to 14 decimal places and are marked approximate if needed; exact odds remain visible. Every dive is independent; even one million draws does not guarantee a one-in-a-million result.

## categories.json and collections.json

Each is an array of objects with required `id` and `name`, optional `description` and `order`. Every item references exactly one category, and zero or more collections. To delete a category or collection, remove its item references first. Collections are thematic filters, not separate draw pools. Example:

```json
[{"id":"engineering","name":"Engineering","description":"Robotics and mechanisms","order":0}]
```

## settings.json

Object fields (all optional): `title` (LARPSoc Krillion), `tagline` (How deep can you go?), `intro` (Discover the unexpected.), `accent` (#ff793d), `button` (Dive in), `storageKey` (larpsoc-krillion), `hideUndiscovered` (false), `cooldown` (650 milliseconds; integer between 0 and 3000). Changing storageKey starts a separate local collection. Hidden items retain their rarity and odds but their names, artwork and descriptions are masked in the UI; JSON remains public. Keep custom colours bright enough for accent text against dark backgrounds. Layout, navigation labels, system messages and logo are source-level design assets rather than content fields.

## Troubleshooting

If configuration cannot load, the site shows a configuration error and retry control. Check the exact file or field in the message. The workflow rejects malformed JSON, invalid references, duplicate IDs, impossible probability sums and missing images before deployment. If a test fails, fix JSON and push again; the last successful Pages deployment stays available. If an image fails to load, check spelling and capitalization. If history appears missing, check the browser profile, storage key, and origin; history is local only.
