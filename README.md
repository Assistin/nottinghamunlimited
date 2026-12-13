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

1. In Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → connect `Assistin/nottinghamunlimited`.
2. Build settings:
   - **Framework preset:** Astro (or None)
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Root directory:** `/`
   - **Node version:** `22` (or set `NODE_VERSION=22` env var)
3. Deploy a preview from this PR branch. Review the `*.pages.dev` URL.
4. **Do not** attach the custom domain or change DNS until content is signed off.
5. At cutover (separate approval):
   - Pages → Custom domains → `www.nottinghamunlimited.com` (+ apex if desired)
   - Update Cloudflare DNS `www` / apex to Pages only
   - **Leave Google Workspace MX/TXT and `crm.nottinghamunlimited.com` alone**
6. Recommended dashboard hardening (manual): WAF managed rules / Bot Fight Mode, SSL Full (strict), always-use-HTTPS (already implied by HSTS in `_headers`).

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
