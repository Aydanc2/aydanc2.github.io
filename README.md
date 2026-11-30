# LARPSoc Krillion v3 — Deep Dive edition

New full-screen pixel-art ocean, cyan/pink retro UI, AI-assisted answer checking and expandable result answer banks. See [AI-SETUP.md](AI-SETUP.md) for secure Cloudflare setup. The frontend remains static; AI requires a separate Worker.

# LARPSoc Krillion v2
A static, independent seven-question daily trivia game. No loot, random selection, backend, dependencies, accounts or fees. Each correct answer is assigned a rarity by the editor. Default maximum 700 points / 7,000 m.

## Run locally
Install Python 3, open this folder in a terminal, run `python -m http.server 8000`, then open `http://localhost:8000`. Do not double-click index.html: browsers restrict JSON fetches from file URLs. Node 22 is only needed for `npm test` (no npm install needed).

## Deploy to GitHub Pages
Create a public repository, copy all files including `.github` into its root, commit and push to `main`. In Settings → Pages select GitHub Actions. Run the included workflow if it hasn't started. It tests configuration then publishes only runtime files. All paths are relative, so project and root Pages URLs work. For an existing v1 repo, replace its files rather than merging old loot data. Keep `.github/workflows/deploy.yml`. Restrict write access and protect main using GitHub rules where available; no secrets needed.

## Editing
See CONFIGURATION.md. Two sample dives are supplied: 30 November and 1 December 2026. Add each future date to calendar.json and create its question file. No automatic fallback or repeated daily prompts: if today is not scheduled the archive remains available. Dates are UTC on page load or Daily dive selection; an ongoing game is not interrupted at midnight. Future dives are not listed in the archive but their public JSON is accessible. No timer was requested, so play is untimed.

## Integrity
The answer bank is deliberately finite, and rarity values are editorial, not real player frequencies. An unlisted response gets zero even if correct; explicit rejected responses are separately labelled. Duplicate accepted aliases within one question are invalid; a submitted question cannot be answered twice in normal play. The same word can legitimately answer different prompts. The game restores saved answers and recomputes points against current configuration; editing historical questions or tiers can change prior scores, so keep published content stable. Progress is local to browser, no global rankings, no anti-cheat guarantee. Public answers and local storage can be inspected or edited. No actual secrets. Text is rendered as textContent, no HTML injection, no external dependencies, CSP restricts scripts and network to self. Inline style permitted for dynamic colours/depth.

## Tests
`npm test` runs model fixtures plus validation of every actual scheduled challenge. Fixtures are intentionally independent of editable live content. Browser smoke testing was attempted but local navigation was blocked by the execution environment; UI interaction and visuals remain unverified. No live deployment has been performed.
