# cloudflare.md

Local application of the bevry-vibes skills [cloudflare.md](https://github.com/bevry-vibes/skills/blob/main/cloudflare.md) — see the upstream [local tweaks pattern](https://github.com/bevry-vibes/skills#local-tweaks-pattern).

## this project's tweaks

- The project deploys as a Cloudflare Worker with static assets. The entry point is `worker/index.ts`, the assets live in `public/`, and `wrangler.jsonc` declares the assets binding and the Workers Custom Domain.
- Local development uses `wrangler dev`. Deploys use `wrangler deploy`. The Worker serves the app routes and falls through to `env.ASSETS.fetch(request)` for the static assets.
- Production secrets are `SESSION_ENCRYPTION_KEY`, `RELOOP_API_KEY`, and `EMAIL_FROM`. Set them with `wrangler secret put`. The optional variable is `RELOOP_BASE_URL`. Names and defaults live in `.dev.vars.example`.
- `.dev.vars` and `source/data/*` use the strongbox filter. Never copy plaintext values from them into a public file.
- The Pages project is retired. The hostname uses a Workers Custom Domain, which creates its DNS record and certificate. Remove any pre-existing DNS record for the hostname before the first deploy.
- Email uses the Reloop HTTP API with the `x-api-key` header and JSON fields `from`, `to`, `subject`, `text`, optional `html`, and optional `reply_to`. The sender domain must be verified in Reloop.
