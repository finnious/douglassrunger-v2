# Douglass & Runger — v2

**v2 — redesign.** Same current content and URLs as the WordPress site, with an upgraded design: mega-menu navigation, editorial typography, practice pages with on-page table of contents + inline lead form, FAQ accordions, testimonials, and a sticky mobile call bar.

Stack: [Astro](https://astro.build/) · [Tailwind CSS v4](https://tailwindcss.com/) · hosted on [Cloudflare Workers](https://developers.cloudflare.com/workers/static-assets/) (static assets + a tiny Worker for the lead form).

## What's in here

| Section | URL pattern | Source |
|---|---|---|
| Home, About, Practice Areas, Contact, FAQ hubs, Privacy, Disclaimer | same as WordPress | `src/pages/*.astro` |
| 46 practice-area pages | `/<slug>/` (e.g. `/divorce/`) | `src/data/practice-areas.json` |
| 8 attorney bios | `/attorneys/<slug>/` | `src/data/attorneys.json` |
| 21 staff bios | `/team/<slug>/` | `src/data/team.json` |
| 28 FAQ articles | `/cases-blog/<slug>/` | `src/data/faqs.json` |
| 33 blog posts | `/blog/<slug>/` | `src/data/blog.json` |
| **5 PPC landing pages** | `/lp/family-law/`, `/lp/estate-planning/`, `/lp/probate/`, `/lp/elder-law/`, `/lp/business-law/` | `src/lib/lp.ts` |

All content was pulled from the live site's WordPress REST API (Dec 2026). Images live under `public/wp-content/uploads/…` at the **same paths** as WordPress (compressed), so old image links keep working.

### PPC landing pages
- `noindex`, excluded from the sitemap and blocked in robots.txt
- No main navigation — one goal: call or submit the form
- Click-to-call header, form above the fold, trust bar, services, process, attorneys, real client testimonials, FAQ accordion, sticky mobile call/form bar
- Forms capture `gclid` + `utm_*` params automatically
- Phone clicks fire a `phone_call_click` GA4 event; `/thank-you/` fires `generate_lead` (set `SITE.ga4` / `SITE.googleAds` in `src/lib/site.ts`)

### Lead form
Forms POST to `/api/lead` (handled in `worker/index.js`), which forwards the submission as JSON to `LEAD_WEBHOOK_URL` (Zapier/Make/CRM) and redirects to `/thank-you/`.

```sh
npx wrangler secret put LEAD_WEBHOOK_URL
```

Until that's set, submissions are only logged in the Worker logs. The Intaker chat widget from the current site is kept on every page.

## Develop / deploy

```sh
npm install
npm run dev        # http://localhost:4321
npm run build      # -> dist/
npx wrangler deploy  # deploy to Cloudflare Workers
```

## Before DNS cutover
- `public/_redirects` maps legacy WP URLs (`/sub-area/*`, `/faq-sub/*`, etc.) to the new pages.
- **Not rebuilt** (WordPress campaign/one-off pages): `/ep/`, `/ep-discovery-call/`, `/elder-law-discovery-call/`, `/elder-law-webinar/`, `/estate-planning-webinar/`, `/epw/`, `/robinwood-seminar/`, `/black-friday/`, `/survey/`, `/pagerobbins/`, `/testimonial/`. Check whether any are in active campaigns before switching DNS.
- Practice-area copy is stored as cleaned HTML in `src/data/*.json` — edit there.
