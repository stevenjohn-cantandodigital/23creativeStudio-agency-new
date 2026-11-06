# 23creativeStudio — agency site (new)

Next.js (static export) rebuild of 23creativeStudio.io, laid out after parallelhq.com and styled with the 23creativeStudio brand (logo, Inter, cyan `#00eaff` / gold `#ffbf00` / magenta `#ee2b8c` on `#0a0a0a`).

- `lib/content.ts` — all site copy (pulled from the live homepage)
- `app/globals.css` — design tokens + every section's styles
- `components/` — interactive pieces (curved hero carousel, team tabs, process reel, FAQ, ask pill, contact form)

## Develop
```bash
npm install
npm run dev
```

## Deploy (Cloudflare Workers, static assets)
`npm run build` writes the static site to `out/`; `wrangler.jsonc` serves that folder.
Cloudflare Workers Builds: build command `npm run build`, deploy command `npx wrangler deploy`.
