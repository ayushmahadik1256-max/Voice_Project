# Shikayat Suno — Bolo. Shikayat Suno.

A voice-first civic complaint tracker for Indian municipal wards. Residents speak in Hindi, Marathi or Hinglish; the system extracts category, location and urgency, creates a ticket such as `SS-2026-00482`, routes it to the right department and escalates overdue tickets to the ward officer.

## Quick start

```bash
npm install
npm run dev
```

- Web: http://localhost:5173
- API: http://localhost:4000/api/health

The app can run on **mock data** in `localStorage` (`VITE_DATA_MODE=mock`, the `.env.example` default) or against the Express + Neon API (`VITE_DATA_MODE=live`, set in this workspace's `.env`).

## Connect Neon PostgreSQL

1. `.env` is already created and gitignored. Paste your Neon **pooled** connection string into `DATABASE_URL`.
2. Run `npm run db:setup`. This generates the Prisma client, applies the checked-in `init` migration, and seeds 10 wards, 6 departments, 30 complaints and the ticket counter.
3. Start both processes with `npm run dev`. The API also applies the migration and seeds automatically on first start if the tables are missing, so this is enough locally. In production, set `NODE_ENV=production` and run `npm run db:setup` as an explicit deploy step.

- Web: http://localhost:5173
- API: http://localhost:4000/api/health

The frontend is in `live` mode via `VITE_DATA_MODE=live` in `.env`. Set it to `mock` if you want to work without a database. Vite proxies `/api` to the Express server.

```bash
npm run typecheck      # TypeScript check (web + API)
npm run build          # production web bundle in dist/
npm start              # API only, tsx runtime
npm run escalate       # run the overdue-escalation job once
```

## Deploy to Vercel

This repo is configured as **one Vercel project**: Vite serves the frontend and `api/index.ts` runs the Express API as a serverless function.

1. Push the repo and import it in Vercel. Framework preset: **Vite**; build command `npm run build`; output `dist`.
2. Add Environment Variables in Vercel:
   - `DATABASE_URL` — your Neon **pooled** connection string
   - `VITE_DATA_MODE` = `live`
   - `VITE_API_URL` — leave unset (the app uses same-origin `/api`)
   - `CRON_SECRET` — any random string, only needed for the escalation endpoint
3. Apply the schema once before the first deploy:

   ```bash
   DATABASE_URL="postgresql://…" npx prisma migrate deploy --schema server/prisma/schema.prisma
   ```

   `postinstall` generates the Prisma client automatically on Vercel.
4. Deploy. `vercel.json` sends `/api/*` to the serverless function and falls back to `index.html` for client routes like `/`, `/overview` and `/report`.

Overdue escalation does not use the local `setInterval` on Vercel. Call `GET /api/cron/escalate` with `Authorization: Bearer $CRON_SECRET`, or add a Vercel Cron entry if your plan supports it:

```json
"crons": [{ "path": "/api/cron/escalate", "schedule": "0 6 * * *" }]
```

## What is included

| Area | Pages / files |
| --- | --- |
| SaaS console | `src/components/shell/AppShell.tsx` — sidebar, topbar search (`/` shortcut), language toggle, mobile drawer. `/` opens the cinematic landing; `/overview` opens the console. |
| Shared UI | `src/components/ui.tsx` — page headers, KPI cards, segmented filters, tables, status badges, meters, detail drawer. Tokens in `src/index.css` + `tailwind.config.js`. |
| Resident flows | `/report`, `/confirmation/:id`, `/track`, `/complaints` — compact forms, filterable tables and ticket detail panels |
| Operations | `/dashboard/officer`, `/dashboard/public`, `/admin` — queue with update panel, analytics charts, reference-data tables |
| Editorial | `/how-it-works`, `/about` — documentation-style pages inside the console |
| Cinematic landing | `/` (also `/story`) — the cinematic landing (`src/sections/`, Aarav, R3F scene), reachable from the sidebar |
| API | `server/src/` — Express routers, Prisma helper, routing/geo/ID/escalation logic |
| Schema + seed | `server/prisma/schema.prisma`, `server/prisma/seed.ts` — 10 wards, 6 departments, 30 complaints |

### API

| Method | Route | Purpose |
| --- | --- | --- |
| POST | `/api/complaints` | Duplicate check (~100 m, same category), generated ID, department routing |
| GET | `/api/complaints/:id` | Status, updates, department and ward |
| GET | `/api/complaints?status=&wardId=&q=&phone=` | Filtered list |
| POST | `/api/complaints/:id/updates` | Officer status update + note |
| POST | `/api/complaints/:id/escalate` | Manual escalation |
| POST | `/api/voice/parse` | Extract category, location, urgency from text |
| GET | `/api/voice/guidance` | Fire / gas emergency numbers |
| GET | `/api/reference` | Wards, departments, routing keywords |
| GET | `/api/stats` | Open / resolved / overdue counts |

Overdue escalation runs every 5 minutes in-process and is also available as a one-shot script (`npm run escalate`) for a cron job.

## Character and story assets

Five transparent Aarav PNGs live in `public/aarav/` and are rendered by `src/components/Aarav.tsx` in the `jump`, `point`, `speak`, `ticket` and `celebrate` poses. Real street-light and dustbin photographs behind the pointing pose live in `public/story/`, with source credits in `public/story/README.md`. Drop-in guidance is in `public/aarav/README.md`. The R3F scene is lazy-loaded, reduces particle counts on small screens and respects `prefers-reduced-motion`.

The product uses a warm ember theme: deep orange shell, cream canvas, amber accents. Typography uses Google Fonts: **Outfit** for display headings, **Plus Jakarta Sans** for UI/body, and **Noto Sans Devanagari** for Hindi and Marathi, with Material Symbols available through the same font link in `index.html`.

## Motion and accessibility

- GSAP + ScrollTrigger drives pinned storytelling and the horizontal officer timeline; Lenis provides smooth scroll; Framer Motion handles page wipes, mask reveals and stagger.
- Every movement is disabled or reduced under `prefers-reduced-motion`; opacity and colour state changes remain.
- Tap targets are at least 44–52 px, body text is high contrast, and EN / हिं / मरा toggles persist across pages.
- Voice input uses the Web Speech API with `hi-IN`, `mr-IN` and `en-IN`; replies use speech synthesis. Browsers without recognition get a typed fallback.

## Data honesty

All numbers on the landing page, dashboards and tables are seeded demo data, clearly labelled. No real complaint figures, names or outcomes are invented. The emergency screen redirects to real Indian emergency numbers before any ticket is created.

## Suggested next steps

1. Add real Aarav PNG poses or a GLB and switch `Aarav.tsx` to the asset component.
2. Add authentication (phone OTP) before exposing the officer/admin routes.
3. Replace schematic ward grid with real ward geojson and coordinate-based duplicate checks.
4. Move escalation to a dedicated cron with idempotency logging.
