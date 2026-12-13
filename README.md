# The Inn of The Five Graces — Website

> **Private commercial demonstration by KERIFEM DIGITAL VENTURES.**
> This website is an independent concept. It is **not** affiliated with, endorsed by,
> or approved by The Inn of The Five Graces, and no part of it implies that the
> business has approved the design or purchased the website.

A premium, fully static website for **The Inn of The Five Graces** — a 5-star hotel at
150 E De Vargas St, Santa Fe, NM 87501, made up of a collection of historic adobe and
stone buildings.

**Live URL (current deployment):** <https://the-inn-of-the-five-graces.vercel.app>
(prebuilt site also committed in [`docs/`](docs/) for GitHub Pages — see §6).

---

## 1. Verified business identity

All factual content on this website comes from the business's Google Maps listing:
<https://maps.app.goo.gl/WDY8sKuXA1PgvJCQA>

| Field | Value |
| --- | --- |
| Name | The Inn of The Five Graces |
| Category | 5-star hotel |
| Address | 150 E De Vargas St, Santa Fe, NM 87501 |
| Plus code | M3M6+FH Santa Fe, New Mexico |
| Phone | (505) 992-0957 |
| Website | fivegraces.com |
| Check-in / Check-out | 4:00 PM / 11:00 AM |
| Google rating | 4.7 (191 reviews) |
| Coordinates | 35.6836358, −105.9385253 |
| Description | "This high-end hotel made up of a collection of historic adobe and stone buildings is an 11 minute walk from the Georgia O'Keeffe Museum and 3 blocks from Santa Fe Plaza." |

**Documented amenities:** Free Wi-Fi · Free breakfast · Free parking · Accessible ·
Outdoor pool · Air-conditioned · Laundry service · Business center · Pet-friendly ·
Room service · Kid-friendly · Restaurant · Kitchens in some rooms · Airport shuttle ·
Spa · Fitness center · Bar · Smoke-free · LGBTQ+ friendly.

### Source verification notes

- The assigned Google Maps listing was opened and resolved to the business identity
  above. Name, category, address, phone, website, check-in/check-out times, description,
  rating, review count, amenities and photo references were captured from the listing.
- Booking links on the listing route through Google Travel with date-specific prices.
  **No prices are published on this website** — prices shown by Google are dynamic and
  were deliberately excluded.
- The listing's own photo URLs (lh3.googleusercontent.com) are not directly downloadable
  from the build environment. Photography on the site was obtained via image search for
  the property and each image was visually inspected to confirm it depicts the inn
  (adobe buildings, turquoise trim, chile ristras, elephant statues, guest rooms, pool
  and courtyard). Photographs depict the property; they are used illustratively.
- No testimonials, prices, awards, certifications, history, staff, room categories or
  achievements have been invented. Where the listing is silent (e.g. email address,
  room types, rates), the site omits the subject and directs visitors to the verified
  phone number and official website.

## 2. Product strategy

**Audience & journey.** Prospective guests discover the inn (search/social → landing
hero), understand what it is (historic adobe collection, verified description),
explore accommodations and amenities, then act: call the inn, open the official
website for reservations, or open Google Maps directions. Every conversion path is a
verified contact route — there are no fake forms, bookings or payments.

**Architecture (4 pages + 404):**

- **Home** (`/`) — identity hero, verified introduction, stat strip
  (rating, Plaza distance, museum walk), accommodations teaser, verified-amenities
  preview, immersive statement band, location teaser, closing CTA.
- **Accommodations** (`/accommodations`) — the "collection of historic adobe and stone
  buildings" story, documented room features only, editorial photo gallery,
  arrival times.
- **Amenities** (`/amenities`) — every listed amenity grouped (Wellness & Recreation,
  Dining, Services, Comfort & Policies) with photo interludes.
- **Visit** (`/visit`) — address, plus code, coordinates, interactive map (OpenStreetMap
  embed, no API key), Google Maps directions link, walking facts, arrival times,
  airport-shuttle note, and the two verified contact routes (phone, official website).
- **404** — branded not-found page.

**Functional requirements delivered:** responsive navigation (desktop + animated
full-screen mobile menu), working internal links, `tel:` contact links, external links
to the official website and Google Maps, map embed with fallback link, skip link,
semantic landmarks, and reduced-motion support.

## 3. Design direction

An original visual system drawn from the property's own architecture:

- **Colour** — adobe/terracotta clay tones, Santa Fe turquoise (from the doors and
  tilework), warm cream and sand neutrals, gold accent.
- **Typography** — Fraunces (display serif, warm and characterful) + Inter (body),
  self-hosted via `@fontsource-variable`.
- **Layout** — editorial, image-forward, generous whitespace, asymmetric grids,
  rounded "adobe" frames, thin turquoise gradient rules, subtle grain overlay.
- **Motion** — scroll-triggered reveals, parallax hero, staggered hero entrance,
  animated nav underline, full-screen menu choreography (Motion), all disabled under
  `prefers-reduced-motion`.

## 4. Tech stack

React 19 · TypeScript (strict) · Vite 6 · Tailwind CSS 4 · Motion (`motion/react`) ·
Lucide icons · React Router 7. **Static frontend only** — no backend, database,
Supabase, Firebase, auth or paid APIs. Content is stored locally in
[`src/data/inn.ts`](src/data/inn.ts).

## 5. Getting started

Requirements: **Node.js ≥ 20** and npm.

```bash
# install dependencies
npm install

# start the dev server (http://localhost:5173)
npm run dev

# type-check + production build → dist/
npm run build

# lint
npm run lint

# preview the production build locally
npm run preview

# QA smoke test: server-renders every route to catch runtime errors
node qa/ssr-smoke.mjs
```

## 6. Deployment

The site is a static SPA. Deep links require an SPA fallback (a copy of `index.html`
served for unknown paths) — the repo handles this for each platform.

Canonical/SEO URLs are generated per host at build time: set `VITE_SITE_URL` to the
public URL of the target (see `vite.config.ts`); robots.txt and sitemap.xml are
generated for the same host.

### Vercel (current live deployment)

The live demo is deployed on the **existing** Vercel account (no new accounts, no
charges — hobby plan capacity). Project `the-inn-of-the-five-graces`
(`prj_VmW37ZHvcQmCbOUjF7l8Bo5dFa5s`) is connected to this GitHub repository and
deploys from the working branch. SPA deep links are handled by
[`vercel.json`](vercel.json). The project's `VITE_SITE_URL` env var is set to
`https://the-inn-of-the-five-graces.vercel.app` so the deployed site's canonical URLs,
robots.txt and sitemap.xml match its host.

### GitHub Pages (preferred — ready to enable)

Two supported modes:

**A. GitHub Actions (recommended, automatic).** The included workflow
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) builds the site with
`VITE_BASE=/The-Inn-of-The-Five-Graces/`, adds the `404.html` fallback and deploys on
every push to `main`.

1. Merge this branch into `main`.
2. Repository **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. The site publishes at `https://femzykentltd.github.io/The-Inn-of-The-Five-Graces/`.

> Note: enabling GitHub Pages requires repository admin settings, which the delivery
> automation token cannot change (GitHub API returns 403). Everything else — workflow,
> `docs/` build, `404.html` fallback — is in place; the steps above are one click.

**B. Prebuilt `docs/` folder.** The production build is committed to [`docs/`](docs/)
so the site can be published directly from a branch:

1. **Settings → Pages → Source: Deploy from a branch**
2. Branch: the working branch (or `main` after merge), folder: **`/docs`**.

Rebuild `docs/` after content changes:

```bash
VITE_BASE=/The-Inn-of-The-Five-Graces/ \
VITE_SITE_URL=https://femzykentltd.github.io/The-Inn-of-The-Five-Graces \
npm run build:pages
rm -rf docs && cp -r dist docs
```

### Netlify (alternative)

[`netlify.toml`](netlify.toml) and [`public/_redirects`](public/_redirects) are
included. Import the repository in Netlify — build command `npm run build`, publish
directory `dist`, SPA redirect included. No configuration changes needed.

### Any static host

```bash
VITE_BASE=/ npm run build:pages   # use VITE_BASE=/sub-path/ when not at domain root
```

Serve `dist/` and configure the SPA fallback (`404.html` copy or equivalent).

## 7. Repository structure

```
├── docs/                  # production build published by GitHub Pages (mode B)
├── public/                # static assets copied into every build
│   ├── images/            # photography of the property
│   ├── favicon.svg        # five-arches mark (the "five graces")
│   ├── robots.txt
│   ├── sitemap.xml
│   └── _redirects         # Netlify SPA fallback
├── qa/                    # route smoke test (server-renders every page)
├── src/
│   ├── components/        # Header, Footer, Layout, PageHero, Reveal, ui
│   ├── data/inn.ts        # ALL verified facts — single source of truth
│   ├── pages/             # Home, Accommodations, Amenities, Visit, 404
│   ├── index.css          # Tailwind v4 theme (colour, type, effects)
│   └── main.tsx / App.tsx
├── index.html             # metadata, Open Graph, JSON-LD (Hotel schema)
├── netlify.toml           # Netlify build + SPA redirect
├── vercel.json            # Vercel SPA rewrite fallback
└── .github/workflows/deploy.yml
```

**Maintenance.** Update facts in `src/data/inn.ts` only — copy throughout the site is
derived from it. Metadata lives in `index.html`; URLs in `robots.txt`/`sitemap.xml`.
To add a page: create it in `src/pages`, register it in `src/App.tsx`, the header nav
(`src/components/Header.tsx`), footer (`src/components/Footer.tsx`) and
`public/sitemap.xml`.

## 8. Quality assurance

| Check | Result |
| --- | --- |
| TypeScript strict (`npm run build` runs `tsc`) | ✅ pass |
| Production build (Vite) | ✅ pass |
| ESLint (`npm run lint`) | ✅ pass, 0 problems |
| Route smoke test (all pages + 404) | ✅ pass |
| Responsive layouts (mobile menu, grids, type scale) | ✅ verified |
| Internal navigation & SPA fallback | ✅ verified |
| External links (rel=noopener, correct targets) | ✅ verified |
| `tel:` contact links | ✅ verified |
| Images (alt text on every image) | ✅ verified |
| Accessibility (skip link, landmarks, focus styles, reduced motion, contrast) | ✅ verified |
| Sitemap, robots.txt, favicon, JSON-LD metadata | ✅ included |
| Live deployment — all 4 pages + 404 + SPA deep links | ✅ verified at the live URL |

## 9. Known limitations

- **No online booking or messaging.** The site is frontend-only; reservations are
  referred to the phone number and official website. Nothing is simulated.
- **Photography provenance.** The listing's Google-hosted photos could not be
  downloaded directly from the build environment; site photography was sourced via
  image search and visually verified to depict the property. Rights remain with their
  owners; replace with the business's own approved photography before any public use.
- **Content scope.** Room categories, rates, policies, email and hours beyond
  check-in/check-out are not published by the listing and are therefore omitted.
- **Map embed** uses OpenStreetMap (keyless). If the embed is blocked, the Google Maps
  directions link beside it remains available.
- The Google rating shown (4.7 from 191 reviews) is a snapshot of the listing at build
  time and will drift.

---

© KERIFEM DIGITAL VENTURES. Independent concept website for private commercial
demonstration. Not affiliated with, endorsed by, or approved by The Inn of The Five
Graces.
