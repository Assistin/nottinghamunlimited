# Keeping Innovation Alive — migrate notes

Source site: [https://www.keepinnoalive.com](https://www.keepinnoalive.com) (Squarespace).

## Shipped in the Listen PR

- Header **Views** dropdown: **Read** → `/views`, **Listen** → `/listen`
- NUV-styled `/listen` landing for *Keeping Innovation Alive*
- Season 1 catalog (16 episodes) with Spotify episode embeds + platform links
- Guest/recommend CTA uses `quinn@nottinghamunlimited.com` (mailto only; no form)
- CSP `frame-src` allows `https://open.spotify.com` for embeds

## Source inventory (scoped)

| Area | Notes |
| --- | --- |
| Pages | `/`, `/episodes`, `/season-1`, 16 `/episodes/s1-*` posts |
| Hosting | Squarespace; social/OG art on Squarespace CDN |
| Audio | Spotify show `3AUG6tAS7zlx4lPhtc3ydQ`; per-episode embeds |
| Platforms | Spotify, Apple Podcasts, YouTube `@innovate-now`, Amazon Music, iHeart, Audible (+ Deezer/Pandora/TuneIn on source) |
| Branding | InnovateNOW / KeepInnoAlive artwork; Work Sans on source |
| Contact on source | `bill@bnottingham.com` mailto — **not** used on NUV; NUV keeps `quinn@` |

## Deferred (follow-up PR / ops)

1. **Per-episode NUV routes** (`/listen/[slug]`) with full notes, artwork, and canonical SEO (currently link out to keepinnoalive notes).
2. **Hosted artwork** — copy episode tiles / show art into `public/images/podcast/` instead of hotlinking Squarespace CDN.
3. **RSS / Apple / directory listings** — point feeds and “website” URLs at nottinghamunlimited `/listen` when ready.
4. **Domain cutover** — `keepinnoalive.com` → redirects to `/listen` (and optional per-episode redirects); cancel Squarespace only after redirects + DNS plan.
5. **Season 2+ / new episodes** — editorial workflow to append `src/data/podcast.ts` (or a content collection).
6. **Transcripts / show notes polish** — richer guest bios and quotes beyond the scraped blurbs.
7. **Footer / sitemap polish** — optional Views group labeling; confirm sitemap picks up `/listen` after deploy.

## Decision for this PR

Prefer in-site Listen landing with embeds over a bare external redirect. Full content/domain migration is larger than one PR and is listed above.
