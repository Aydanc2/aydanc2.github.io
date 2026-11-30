# Cloudflare AI setup

The GitHub Pages frontend never reads `.env`. Only a separate Cloudflare Worker calls the REST API. The game runs with exact JSON matching until you configure `aiEndpoint`. Exact matches, explicit rejections and skips do not spend AI quota. Unknown answers are sent to Cloudflare and the model can only select an existing curated answer, never set its rarity or score. An unlisted fact remains worth zero until you add it to your bank. AI can make errors, including incorrect equivalence matches; review and add explicit aliases/rejections. Player answer text is sent to Cloudflare; do not enter personal information.

## 1. Publish the static frontend
Follow README. The Pages workflow copies only index.html, src, data and assets. `.env`, Worker source and tests are not deployed. Do not publish the repository root through a different workflow. The placeholder `.env` is included in the ZIP but ignored by Git. If missing after a clone, copy `.env.example` to `.env`.

## 2. Fill `.env`
Use the Cloudflare Workers AI dashboard to create an account-scoped Workers AI API token and copy your account ID. Replace the placeholders. The requested model was marked deprecated November 20, 2026; if requests fail because it is unavailable, choose a supported text-generation model from the current Cloudflare model catalogue. The Worker supports REST models that return `result.response` as a string. Keep the token private.

## 3. Deploy the Worker
Install Node.js 22 or newer. In `worker/wrangler.toml`, set SITE_URL to the full published Pages URL (including trailing slash), e.g. `https://your-username.github.io/krillion/`. Sign in with `npx wrangler login` (installing Wrangler through npx if prompted). From the project root run `npm run deploy:ai`. The script reads your `.env`, deploys the Worker, then uploads account ID, API token and model as Worker secrets. It does not write secrets to the static frontend. For later secret/model changes rerun the same command. If Wrangler prompts for a name collision, choose a unique name in wrangler.toml first. Alternatively use the Cloudflare dashboard to set the three encrypted secrets manually.

## 4. Connect the game
Copy the deployed Worker URL and append `/check`, e.g. `https://larpsoc-krillion-ai.your-subdomain.workers.dev/check`. Put that URL in `data/settings.json` under `aiEndpoint`, commit and push. Open the deployed site and try an unfamiliar spelling of a curated answer. The UI displays a checking state and allows retry/skip on errors. Known answers still work when the AI service is down. Set `aiEndpoint` to an empty string to turn AI off. The default CSP allows HTTPS workers.dev endpoints only.

## Security and cost
Cloudflare Workers/Workers AI have free quotas, not unlimited free calls. Keep the account on the Free plan to avoid paid overage. The public Worker limits request size and accepts only dates/questions from the configured site. CORS restricts browser origins, but does NOT stop scripted requests. Before wide public release, configure Cloudflare rate limiting or Turnstile and monitor usage. No robust anti-cheat or global scores: clients can inspect answer JSON and edit localStorage. Do not use this as a trusted leaderboard. The supplied model integration has mocked tests; a real request requires your credentials and deployment.
