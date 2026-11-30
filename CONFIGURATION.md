# Configuration guide
All files are UTF-8 JSON. No comments or trailing commas. Edit only data/ for content; no rebuild is necessary. Run npm test before pushing (GitHub Actions also validates). Error messages identify invalid configuration. The engine is strict rather than silently accepting conflicting data.

## Daily challenges
`data/calendar.json` is an array of unique ISO UTC dates, e.g. `["2026-11-30", "2026-12-01"]`. For each date create `data/questions/YYYY-MM-DD.json`. Each file has `date` and `questions` (exactly seven). Example question object (repeat with unique ids for all seven):
```json
{
  "id": "penguins",
  "category": "Nature",
  "prompt": "Name a species of penguin.",
  "answers": [
    {"text": "Emperor penguin", "aliases": ["emperor"], "rarity": "common"},
    {"text": "Galápagos penguin", "aliases": ["galapagos"], "rarity": "very-rare"}
  ],
  "rejected": ["polar bear"]
}
```
The array order is the play order. Each question has at least one accepted answer; use more to broaden the bank. All text and aliases are case-insensitive; accents, apostrophes, dash variants and repeated spaces are normalised. Punctuation such as + is preserved (C++ differs from C). Explicit aliases support synonyms and abbreviations; do not add a redundant alias that normalises to the same answer. Rejected entries cannot overlap accepted names. Unlisted answers are never automatically marked factually wrong, but score zero. No fuzzy matching or AI. Categories are free-text labels. Rename or remove questions by editing the array, preserving exactly seven. The sample banks are intentionally incomplete and their tier assignments illustrative; review them before publishing.

## Rarities
`data/rarities.json` is an array. Each object has unique `id`, `name`, positive safe integer `points`, hex `colour` (#RRGGBB), `description`, nonnegative integer `order`, and `effect` (quiet, glow, burst, spectacular). The order controls the help legend and breaks score ties for best rarity. Assign the id to answers. To delete a tier, first change all references in every question. You can add a tier or change point values freely; the maximum updates to seven times the highest configured tier score. For a reachable maximum ensure each question includes an answer at the top tier. No popularity thresholds needed because rarity is explicitly assigned. Effects use built-in animation presets; new animation types require CSS/model changes. Choose readable colours.

## Depth zones
`data/depth-zones.json`: ordered array of objects with integer `depth` (first 0, strictly increasing), `name` and hex `colour`. The active zone is the last zone whose threshold is at or below the current depth. These are stylised game zones, not scientific classifications. `settings.json` metresPerPoint defaults to 10.

## Settings
`title`, `tagline`, `intro`: game text. `questionsPerDive`: must be 7. `metresPerPoint`: positive safe integer. `allowReplay`: false by default (true adds a reset button to completed dives). `shareTemplate`: supports {title}, {date}, {rows}, {points}, {depth}. `shareRow`: supports {number}, {rarity}, {points}, {depth}. Use JSON escaped newlines. Unknown placeholders appear literally. Sharing copies the summary without revealing answers. Layout, navigation text, feedback copy and sprite art remain in source/assets. No administration panel.

## AI checking
Set `aiEndpoint` in settings.json to the deployed HTTPS workers.dev URL ending in `/check`. Empty disables AI. AI matches unknown wording to existing answers; scores always come from rarities.json. See AI-SETUP.md.
