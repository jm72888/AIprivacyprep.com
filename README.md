# CIPP / AIGP Practice Quiz

A practice quiz app for the IAPP CIPP/US, CIPP/E, and AIGP certifications:
instant feedback with explanations, domain filtering, and per-domain score
breakdowns. See `context.md` for full product context. `supabase/schema.sql`
is a superseded draft schema kept for historical reference — see
`ROADMAP.md` for the current AWS Blocks-based Phase 2 plan.

## Development

```bash
npm install
npm run dev
```

## Status

Live at [aiprivacyprep.com](https://www.aiprivacyprep.com), auto-deployed
via Vercel on every push to `main`.

Phase 1 (current): fully working app against local data
(`src/data/`), with quiz attempt history stored in the browser's
`localStorage`.

Phase 2 (not yet started): swap `src/lib/localDataClient.ts` for an AWS
Blocks `Database`-backed implementation of `src/lib/dataClient.ts`, add
owner auth via AWS Blocks `AuthCognito`.

See `ROADMAP.md` for the detailed done/in-progress/not-started breakdown,
known gaps, and open product decisions.
