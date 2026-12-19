# Frequency

Meet someone in person, let them scan your card, both tap **Reveal**, and see your compatibility on both phones within seconds.

This is a mobile-first web app (Next.js + Supabase). Phone cameras open the QR link directly, so nobody needs to install anything to scan a card. It can be wrapped as a native app later.

## What's built

| Part | Where | Status |
| --- | --- | --- |
| 100-question quiz in 10 chapters (42 unlock the card, the rest is an optional deep dive) | `src/lib/engine/questions.ts` | Done |
| Scoring engine (Big Five, four-letter type, thinking style, values, lifestyle, communication, work style and roles, love and attachment, friend role, hobbies, zodiac; modes, top 3, starters, low-score ranges) | `src/lib/engine/` | Done, 27 tests |
| Database schema, security rules, helpers | `supabase/migrations/0001_init.sql` | Done, run against Postgres 16 |
| API: profile, permanent card codes, scan, consent, reveal, save/connect/delete/block/report | `src/app/api/`, `src/lib/server/frequency.ts` | Done, not yet run against a live Supabase project |
| Screens: assessment, card, scan landing, consent, reveal, full report, saved, settings | `src/app/` | Done, builds |
| Clickable two-phone demo using the real engine | `demo/` (`npm run demo` → `demo/index.html`) | Done |

## Run it

1. Create a Supabase project. Then:
   - Run the files in `supabase/migrations/` in order in the SQL editor, or use `supabase db push`.
   - Turn on **Authentication → Providers → Anonymous sign-ins**.
   - Optional: schedule `select public.expire_stale();` with pg_cron to run every minute.
2. Copy `.env.example` to `.env.local` and fill in the URL, the anon key and the service role key.
3. Install and start:
   ```bash
   npm install
   npm run dev
   ```
4. To test with two real phones, deploy to Vercel (add the same env vars there). Open the site on both phones. On one phone, finish the assessment and open the card. Scan that card with the other phone's camera.

## Scripts

- `npm test`: engine tests
- `npm run simulate`: score spread across 4,000 random pairs, used to calibrate
- `npm run demo`: rebuilds the standalone demo page
- `npm run typecheck` / `npm run build`

## How the exchange works

```
Phone A: /card ── shows QR of /c/<token>   (permanent per person; reset it in Settings)
Phone B: camera → /c/<token> → POST /api/scan → exchange created (pending, 60s window)
Both:    tap Reveal → POST /api/exchanges/:id/respond
Server:  when both consented → compare() → reveals row (snapshot) → status 'revealed'
Both:    poll /api/exchanges/:id → reveal animation
```

If the scanner hasn't finished the assessment yet, the exchange becomes `awaiting_assessment` for up to 7 days. Once they finish, both people are asked to reveal.
