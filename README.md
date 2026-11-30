# LARPSoc Krillion

An independent, ocean-inspired random specimen discovery game. Vanilla HTML, CSS and ES modules, no npm dependencies, no backend, no build step. All artwork is original example SVG artwork. Inspired by https://krillion.io/ but not affiliated with it.

## Deploy free on GitHub Pages

1. Create a **public** GitHub repository (e.g. `larpsoc-krillion`). Extract the ZIP and upload the **contents** of its folder, including `.github`, to the repository root on the `main` branch. Using Git locally is recommended because the workflow directory starts with a dot.
2. In repository **Settings → Pages → Build and deployment → Source**, choose **GitHub Actions**.
3. Open **Actions → Validate and deploy GitHub Pages → Run workflow** if the initial push did not deploy. Subsequent pushes to `main` automatically test and deploy the site.
4. Open the URL shown in the deployment job, normally `https://USERNAME.github.io/REPOSITORY/`. For a user-site repository named `USERNAME.github.io`, the URL is `https://USERNAME.github.io/`.

All assets, modules and JSON are relative to the site root document. Hash navigation needs no special rewrite rules. The workflow copies the static files verbatim; it does not compile content. GitHub Actions uses official actions pinned to major releases; for stronger supply-chain control, pin reviewed commit SHAs and periodically update them. Free Pages is available for public repositories under GitHub's free plan, subject to its usage limits.

### Local development

From the extracted project directory run `python -m http.server 8000`, then visit `http://localhost:8000/`. Do not double-click index.html; browsers restrict module and JSON fetches from file URLs. Python is only a local preview tool, not a deployment dependency.

Run `node --test tests/*.test.mjs` (Node 22 recommended) to validate configuration and test the exact probability engine. No installation required.

## Editing content

Edit files inside `data/` in GitHub and commit to main (or submit a pull request). Use valid JSON: double quotes, no trailing commas, no comments. The website loads these files at runtime. See [CONFIGURATION.md](CONFIGURATION.md) for every supported field, mathematical examples and troubleshooting.

- `rarities.json`: tier names, colours, exact probabilities, display order, celebration.
- `items.json`: specimen names, descriptions, images, tier, category, weight, metadata and featured status.
- `categories.json`: category definitions.
- `collections.json`: special collection definitions.
- `settings.json`: branding, accent, button text, local collection settings.

Put new images in `assets/items/` and use paths such as `assets/items/my-item.webp`. Use your own artwork or images you have permission to publish. Keep IDs stable to preserve existing local discovery history. If removing a rarity, first reassign or remove its items and rebalance probabilities.

## Architecture

`src/model.js` is the pure validation and probability layer, independent of the DOM. `src/app.js` handles navigation, data loading, rendering and local storage. `src/style.css` provides responsive styling. A future admin editor can call the same `validate()` function before exporting JSON; publishing still requires authorized repository access. There is no runtime dependency on GitHub APIs.

## Security and limitations

All code, item data and probabilities are public. Web Crypto and rejection sampling prevent biased random selections, but cannot prevent someone with developer tools from changing local state or executing their own draws. The local collection is not authoritative or synced; do not use it for prizes, verified rankings or competitive scoring. No secrets or personal data belong in the repository. Text is inserted using DOM textContent, image paths are restricted to local assets, and a meta CSP blocks external scripts, network calls and object embedding (inline styles are allowed for configured colors). The meta CSP cannot enforce frame-ancestors; GitHub Pages does not offer arbitrary response headers. The UI locks the draw during its reveal; this is not a security boundary.

Restrict repository write access, enable two-factor authentication, require reviewed pull requests and passing checks via branch rules where supported, and protect the Pages deployment environment. Consider requiring an independent validation workflow on pull requests before merging. Never commit credentials. The supplied workflow validates on main before deploying.
