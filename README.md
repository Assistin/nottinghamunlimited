# Nottingham Unlimited Ventures — Marketing Site

Astro + TypeScript static rebuild of [www.nottinghamunlimited.com](https://www.nottinghamunlimited.com) for **Cloudflare Pages**.

## Stack

- Astro 7 (static output)
- Content collections for Views posts
- `public/_headers` security headers (HSTS, CSP, framing, etc.)
- `public/_redirects` for Squarespace orphans/tags
- `@astrojs/sitemap`
- `@astrojs/cloudflare` kept as a dependency for a future Workers/Pages Functions path (current site is fully static)

## Local development

```bash
npm install
npm run dev
```

```bash
npm run build
npm run preview
```

## Cloudflare Pages setup

Build settings live in the **Cloudflare dashboard** (no `wrangler.toml` in-repo — Pages rejects Worker-only keys like `[assets]`).

1. Workers & Pages → **Create** → **Pages** → connect `Assistin/nottinghamunlimited`.
2. Build settings:
   - **Framework preset:** Astro (or None)
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Root directory:** `/`
   - **Node version:** `22` (`NODE_VERSION=22` and/or `.nvmrc`)
3. Production branch: `main`. After a config change, deploy the **latest** `main` commit (not an older failed deployment).
4. **Do not** attach the custom domain or change DNS until content is signed off.
5. At cutover (separate approval): Pages custom domain + DNS only; leave MX/TXT and `crm.nottinghamunlimited.com` alone.
6. Dashboard hardening (manual): WAF managed rules / Bot Fight Mode, SSL Full (strict).

### Optional CLI deploy

```bash
npm run build
npx wrangler pages deploy dist --project-name=nottinghamunlimited
```

Requires Cloudflare account auth (`wrangler login` or API token).

## Contact policy

No website lead form. Sitewide Connect uses `mailto:quinn@nottinghamunlimited.com`.

## License / content

Brand assets and copy migrated from the live Squarespace site for NUV’s own use.
