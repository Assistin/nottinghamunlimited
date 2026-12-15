# Cloudflare Pages — deploy & harden

## Preview (no DNS changes)

1. Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → connect GitHub `Assistin/nottinghamunlimited`.
2. Build:
   - Command: `npm run build`
   - Output: `dist`
   - Node: `22` (`NODE_VERSION=22`)
3. Deploy from PR branch `cursor/astro-marketing-scaffold-bd32` for a `*.pages.dev` preview.
4. There is **no** in-repo `wrangler.toml` (avoids Pages config validation errors). Set build command/output only in the dashboard.
5. Optional CLI (requires account auth):

```bash
npm run build
npx wrangler pages deploy dist --project-name=nottinghamunlimited
```

## Production cutover (later — needs explicit approval)

1. Pages → Custom domains → add `www.nottinghamunlimited.com` (and apex if desired).
2. Update Cloudflare DNS for `www` / apex to Pages only.
3. **Do not change** Google Workspace MX/TXT or `crm.nottinghamunlimited.com`.
4. SSL/TLS: Full (strict); Always Use HTTPS on.

## Security (in-repo already)

`public/_headers` ships:

- HSTS
- CSP (tight; fonts from Google Fonts; Spotify embeds via `frame-src https://open.spotify.com`; no third-party scripts by default)
- `X-Frame-Options: DENY` / `frame-ancestors 'none'`
- `nosniff`, Referrer-Policy, Permissions-Policy

## Dashboard WAF guidance (manual clicks)

1. **Security → WAF**: enable Cloudflare Managed Ruleset (and OWASP if available on plan).
2. **Security → Bots**: Bot Fight Mode (or Super Bot Fight on paid).
3. **Security → Settings**: challenge suspicious traffic as needed; keep analytics privacy-friendly.
4. After custom domain: confirm `_headers` HSTS is present on HTTPS responses (`curl -sI`).
5. Optionally enable Cloudflare Web Analytics (site previously used it) — add beacon only if CSP `script-src`/`connect-src` are updated to match.

## Out of scope until approved

- Pointing live DNS away from Squarespace origin
- Canceling Squarespace website/domain
