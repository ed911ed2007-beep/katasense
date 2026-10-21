# KataSense

KataSense Iteration 1 is a Traditional Chinese, local-only demonstration of a karate kata knowledge and manual coaching workspace. It does not upload video, authenticate real people, call AI, or calculate official WKF scores.

## Local use

Requires Node 20+. From an approved registry or reviewed offline artifact bundle, run `npm install`, then `npm run dev`. Quality commands: `npm run lint`, `npm run typecheck`, `npm test`, `npm run test:e2e`, and `npm run build`.

The current corporate environment cannot reach the approved npm registry and its cache does not contain Next.js/React, so no lockfile was fabricated and runtime checks remain explicitly pending. Do not disable TLS or use an unknown mirror. See `docs/test-report.md`.

## Safety boundaries

All records are local fixtures labelled `示範資料`. Supabase migrations are drafts only. Keep `SUPABASE_SERVICE_ROLE_KEY` server-side; do not activate uploads until retention, minors/guardian consent, limits, region, and grant flow receive human approval.

## Source status

The public site links to the WKF 2026 document supplied by the project brief, but its articles have not been mapped by a human reviewer. Display content remains `待逐條查核` and is not a competition ruling.
