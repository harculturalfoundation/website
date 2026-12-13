# harfoundation.org.au

Website for HAR Cultural Foundation Ltd. Next.js 16 (App Router, Cache Components), deployed on Vercel.
Content editing for **What’s On** and **Journal (山书心声)** is in Sanity Studio (`/studio`).

## Run locally

```bash
npm install
npm run dev          # http://localhost:3000
```

Without any environment variables the site runs on built-in content (`lib/seed.ts`): the HAR Creative Week 2026 programme and the 2027 announcement. Copy `.env.example` to `.env.local` to connect services.

## Where things are

| | |
|---|---|
| `app/` | One folder per page. URLs match the old Squarespace site (`/about-us`, `/our-mission`, `/our-vision`, `/harbookclub`). |
| `lib/pages.json` | Verbatim text of the four original pages, copied from the old site. Do not edit wording without sign-off. |
| `lib/content.ts` | Reads events and stories from Sanity, or from `lib/seed.ts` when Sanity isn’t connected. Cached for minutes; the publish webhook refreshes it at once. |
| `components/` | Header, footer, page blocks, forms. |
| `app/globals.css` | All styles. Palette: `#141414` ground, `#f7f3ea` text, one accent `#e0cbb4`. Type: Helvetica Neue / Helvetica. |
| `public/img`, `public/video` | Photos and the 10-second hero loop. |
| `studio/` | Sanity Studio (separate `npm install`). |

## Services to connect

| Service | What for | Env vars |
|---|---|---|
| Sanity | Events and Journal editing | `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, `SANITY_REVALIDATE_SECRET` |
| Stripe Payment Links | Donations with automatic tax receipts | `NEXT_PUBLIC_DONATE_URL_ONCE`, `NEXT_PUBLIC_DONATE_URL_MONTHLY` |
| Resend | Contact form and newsletter emails | `RESEND_API_KEY`, `CONTACT_TO`, `CONTACT_FROM` |

### Sanity setup (once)

```bash
cd studio
npm install
npx sanity login
npx sanity init --env      # create the project; note the project ID
SANITY_STUDIO_PROJECT_ID=<id> npx sanity deploy   # Studio at https://har-foundation.sanity.studio
```

Then in sanity.io/manage → API: add the site’s domain under CORS origins, and add a webhook
(`POST https://www.harfoundation.org.au/api/revalidate`, header `Authorization: Bearer <SANITY_REVALIDATE_SECRET>`, projection `{_type}`).

### Deploy

Push this folder to a GitHub repository, import it at vercel.com/new, add the environment variables, then point `harfoundation.org.au` at Vercel (Settings → Domains).

## Chinese version

Every page also exists at `/zh/…`. Page text sits side by side as `t("English", "中文")` in `views/` and `components/`; the long About texts are in `lib/pages.json` and `lib/pages.zh.json`. In Sanity, fill in the 中文 tab; empty fields show the English.

## Not done yet

- Governance reports: add entries to `REPORTS` in `views/Governance.tsx` once supplied.
- Privacy statement page.
- Helvetica web-font licence (Helvetica Now / Neue Haas). Without it, Windows shows Arial.
