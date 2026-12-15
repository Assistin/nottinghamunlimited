# Keeping Innovation Alive — migrate notes

Source site: [https://www.keepinnoalive.com](https://www.keepinnoalive.com) (Squarespace).

## Shipped

- Header **Views** dropdown: **Read** → `/views`, **Listen** → `/listen`
- NUV-styled `/listen` landing for *Keeping Innovation Alive*
- Season 1 catalog (16 episodes) with Spotify show + featured embeds; catalog embeds open on demand
- Episode artwork thumbnails (Squarespace CDN until hosted cutover)
- Platform links (Spotify, Apple, YouTube, Amazon Music, iHeart, Audible)
- Guest CTA: dual mailto (`Be a guest` / `Recommend someone`) → `quinn@nottinghamunlimited.com` (no form)
- CSP `frame-src` allows `https://open.spotify.com` for embeds
- Hosted show OG art at `/images/podcast/keepinnoalive-og.jpg`
- PodcastSeries JSON-LD on `/listen`

## Finalize checklist (pre–keepinnoalive.com cutover)

Use this before treating `/listen` as the canonical show home on NUV. Domain cutover is **out of scope** for the polish PR.

### Layout

- [x] Hero + jump links (Platforms / Latest / Season 1 / Be a guest)
- [x] Intro + show embed side-by-side on desktop
- [x] Featured latest episode with art + embed
- [x] Season 1 list readable on mobile without loading 16 iframes
- [ ] Optional: sticky season subnav if catalog grows (Season 2+)

### Branding

- [x] Show name + host + tagline in hero
- [x] NUV chrome (header/footer) consistent with rest of site
- [x] Hosted show OG image in-repo
- [ ] Host all episode tiles in `public/images/podcast/` (stop Squarespace CDN hotlinks)
- [ ] Decide whether InnovateNOW mark appears on Listen (today: NUV only)

### Episode UX

- [x] Guest-forward titles (not “S1: EPISODE n” as the headline)
- [x] Clean blurbs (no scraped mid-sentence cutoffs)
- [x] Spotify deep link + expandable embed per catalog episode
- [x] “Episode notes” still point at keepinnoalive.com until per-episode NUV routes
- [ ] Per-episode NUV routes (`/listen/[slug]`) with full notes / canonical SEO

### Platforms

- [x] Six primary platforms linked from Listen
- [ ] Confirm whether to add Deezer / Pandora / TuneIn (present on source)
- [ ] RSS / Apple / directory “website” URL → nottinghamunlimited `/listen` (ops; after polish merge)

### Guest CTA

- [x] Mailto-only (project preference: no form)
- [x] Separate subjects for guest vs recommendation
- [x] Quinn contact email only (not source `bill@bnottingham.com`)

### SEO

- [x] Canonical `/listen` on nottinghamunlimited.com
- [x] Meta description aligned with show positioning
- [x] OG image = show art (not generic Views card)
- [x] PodcastSeries JSON-LD with episode list
- [ ] Sitemap confirmed in production after deploy (Astro sitemap includes `/listen`)
- [ ] keepinnoalive.com → `/listen` redirects (domain cutover; separate ops)

## Deferred (follow-up / ops)

1. **Per-episode NUV routes** (`/listen/[slug]`) with full notes, artwork, and canonical SEO.
2. **Hosted episode artwork** — copy tiles into `public/images/podcast/`.
3. **RSS / Apple / directory listings** — point feeds and “website” URLs at NUV `/listen`.
4. **Domain cutover** — `keepinnoalive.com` → redirects to `/listen` (and optional per-episode redirects); cancel Squarespace only after redirects + DNS plan.
5. **Season 2+ / new episodes** — editorial workflow to append `src/data/podcast.ts` (or a content collection).
6. **Transcripts / richer bios** beyond polished blurbs.

## Decision for Listen polish PR

Ship visitor-ready UX on `/listen` without domain cutover. Keep notes links on keepinnoalive.com until per-episode routes exist. Open product decisions are listed unchecked above.
