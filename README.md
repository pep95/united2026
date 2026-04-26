# United 2026 — FIFA World Cup 2026 Fan Website

Fan resource website for FIFA World Cup 2026 (June 11 – July 19, 2026). Built with Next.js 16, TailwindCSS v4, and deployed on Vercel.

🌐 **[united2026.net](https://united2026.net)**

---

## Features

- **Home** — Live countdown to the opening match, tournament stats, match/group previews
- **Groups** — All 12 groups (A–L) with 48 teams and flag icons
- **Schedule** — All 104 matches, filterable by stage / host country / group
- **Stadiums** — All 16 venues across USA, Canada, Mexico with capacity and Google Maps links
- **Cities** — Travel guides for all 16 host cities (airports, highlights, tips)
- **AdSense ready** — `AdBanner` component wired to `NEXT_PUBLIC_ADSENSE_ID`
- **SEO** — Per-page metadata, auto-generated `sitemap.xml` + `robots.txt`, static generation

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16 (App Router, TypeScript) |
| Styling | TailwindCSS v4 |
| Data | Static JSON files in `/data` |
| Images | `flagcdn.com` (country flags via `next/image`) |
| Deploy | Vercel (free tier) |
| Sitemap | `next-sitemap` (runs on `postbuild`) |
| Monetization | Google AdSense |

---

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Project Structure

```
united2026/
├── app/
│   ├── layout.tsx          # Global layout (Header, Footer, AdSense script)
│   ├── page.tsx            # Home page
│   ├── groups/page.tsx
│   ├── schedule/page.tsx
│   ├── stadiums/page.tsx
│   └── cities/page.tsx
├── components/
│   ├── Header.tsx          # Sticky nav with mobile menu
│   ├── Footer.tsx
│   ├── CountdownTimer.tsx  # Live countdown (client component)
│   ├── GroupTable.tsx
│   ├── MatchCard.tsx
│   ├── StadiumCard.tsx
│   ├── CityCard.tsx
│   ├── ScheduleFilter.tsx  # Client-side filtering for schedule page
│   └── AdBanner.tsx        # Google AdSense wrapper
├── data/
│   ├── groups.json         # 12 groups × 4 teams
│   ├── schedule.json       # 104 matches
│   ├── stadiums.json       # 16 venues
│   └── cities.json         # 16 host cities
├── lib/
│   └── types.ts            # TypeScript interfaces
├── next.config.ts
└── next-sitemap.config.js
```

---

## Environment Variables

Create a `.env.local` file (already gitignored):

```env
# Google AdSense publisher ID — replace after AdSense approval
NEXT_PUBLIC_ADSENSE_ID=ca-pub-XXXXXXXXXXXXXXXXX

# Used for sitemap generation
SITE_URL=https://united2026.net
```

---

## Updating the Data

The JSON files in `/data` are the single source of truth. Edit them to keep the site current:

| File | What to update |
|---|---|
| `data/groups.json` | Official group draw from [FIFA.com](https://www.fifa.com) |
| `data/schedule.json` | Official kick-off times and venues |
| `data/stadiums.json` | Stable — only update if venues change |
| `data/cities.json` | Stable — update tips/info as needed |

Each `Match` object in `schedule.json`:
```json
{
  "id": 1,
  "stage": "Group Stage",
  "group": "A",
  "matchday": 1,
  "date": "2026-06-11",
  "time": "19:00",
  "home": "Mexico",
  "homecode": "MEX",
  "away": "Germany",
  "awaycode": "GER",
  "venue": "Estadio Azteca",
  "city": "Mexico City",
  "country": "Mexico"
}
```

---

## Deployment

### Deploy to Vercel

```bash
# Option A: Vercel CLI
npm i -g vercel
vercel

# Option B: Push to GitHub and import at vercel.com
```

Add these environment variables in the Vercel project settings:
- `NEXT_PUBLIC_ADSENSE_ID`
- `SITE_URL`

### Connect the Aruba domain

In the **Aruba DNS panel** for `united2026.net`, set:

| Type | Name | Value |
|---|---|---|
| `A` | `@` | `76.76.21.21` |
| `CNAME` | `www` | `cname.vercel-dns.com` |

In **Vercel → Project Settings → Domains**, add `united2026.net` and `www.united2026.net`. SSL is provisioned automatically.

---

## Google AdSense Setup

1. Apply at [adsense.google.com](https://adsense.google.com) — the site must be live with content
2. Add the publisher script verification tag to `app/layout.tsx` if required during verification
3. Once approved, replace the placeholder in `.env.local` and redeploy
4. Ad slots are placed on every page via `<AdBanner slot="..." />`

---

## Build

```bash
npm run build   # builds Next.js + generates sitemap.xml + robots.txt
npm run start   # serves production build locally
```

After a successful build:
- Submit `https://united2026.net/sitemap.xml` to [Google Search Console](https://search.google.com/search-console)
- Run a Lighthouse audit — target 90+ on Performance, SEO, Accessibility

---

## Disclaimer

This is an unofficial fan resource. Not affiliated with or endorsed by FIFA. Group assignments and match schedule are indicative — always verify official information at [FIFA.com](https://www.fifa.com).
