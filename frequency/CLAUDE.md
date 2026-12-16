# Frequency: notes for Claude Code

Product spec: the "Frequency: instant in-person compatibility" doc. In short: people take the assessment once, then exchange cards in person and see their compatibility in 5–10 seconds. Nothing is revealed unless both people consent.

## Architecture

- **Next.js 15 App Router, TypeScript, plain CSS** (`src/app/globals.css`). No UI library.
- **Supabase**: auth (every visitor starts with an anonymous session), Postgres, RLS.
- **The service role is used in API routes only** (`src/lib/supabase/server.ts`). Every route calls `requireUser()` and checks that the caller takes part in the exchange or reveal. Business rules live in `src/lib/server/frequency.ts`.
- **The engine is pure and deterministic** (`src/lib/engine/score.ts`). It runs server-side only, because answers are private. The same code is bundled into `demo/`.

## Rules that must hold (from the spec)

- Answers are never sent to the other person. Only `RevealResult` is.
- A mode is compared only if both people have it on. Romantic also requires each person to match the other's preferences and both to be 18+. A mode one person has off is never shown or hinted at.
- `sensitive` dimensions (faith, kids) count toward scores but are never shown in alignments, differences or starters.
- Scores under 40 are always shown as a range (`displayScore`). Users can choose ranges for every score.
- QR codes carry one-time tokens that expire, never user ids. One reveal per pair per day. Blocks are silent.
- A saved reveal is a snapshot. When either person changes their answers, it's marked `stale`.
- Changing an already-answered section is limited to once every 7 days (`retake_limit`).

## Not done yet (suggested order)

1. Run against a real Supabase project and test end to end on two phones.
2. Replace polling (`/card`, `/x/[id]`) with Supabase Realtime on `exchanges` (already added to the publication; needs an RLS-aware channel).
3. Proximity check: require both devices to be close (Web Bluetooth/NFC where available, or comparing coarse location and timing server-side) before a scan counts.
4. Let anonymous users upgrade their account (email OTP / Sign in with Apple) and add photo upload (Supabase Storage) for the consent prompt.
5. Rate-limit `/api/scan` and `/api/card/token` per user and per IP.
6. Offline: keep the card's code usable and queue the comparison until a connection is back.
7. A native wrapper (Capacitor or Expo) for NFC tap and a lock-screen or wallet-pass card.
8. Check the scoring model against real users' answers and recalibrate `calibrate()` (`npm run simulate`).

## Commands

`npm test` · `npm run typecheck` · `npm run build` · `npm run demo` · `npm run simulate`
