# KataSense Requirements

## Product and users

KataSense is a Traditional Chinese training-analysis workspace for visitors, karate athletes, authorized coaches, content reviewers, and security administrators. Iteration 1 is an offline-safe demonstration: public knowledge, explicitly marked mock training records, and a manual review workbench. It does not upload private video, authenticate real users, calculate WKF scores, or run AI.

## User stories

- As a visitor, I can inspect ten training observation criteria and trace every rules claim to its review status and source.
- As an athlete, I can see a clearly labelled demo dashboard and empty state without mistaking mock data for real analysis.
- As a coach, I can explore a placeholder video timeline and manual annotation workflow without accessing real video.
- As a reviewer, I can distinguish verified, pending, and design-inference content.
- As an administrator, I can review the proposed data model, RLS controls, and threat model before cloud activation.

## Priorities

- P0: KS-001–KS-008: application skeleton, accessible responsive shell, public criteria/rules/kata pages, demo dashboard, mock review workbench, migration/RLS draft, tests and CI.
- P1: KS-009–KS-010: disabled upload prototype with consent copy and a comparison empty state.
- P2: localization, richer charts, pose-analysis research only after validation.

## Non-functional requirements

- `zh-TW`; reserve English labels; strict TypeScript.
- Target WCAG 2.2 AA: visible focus, semantic landmarks, text status in addition to color, 4.5:1 normal-text contrast.
- No horizontal overflow at 360, 768, or 1440 px; content max-width 1280 px.
- Public pages may render on the server. Private media must never be public, cached into public HTML, or included in a sitemap.
- Every mock record says `示範資料`. No fabricated AI confidence, score, pose result, DOI, or official interpretation.

## Out of scope and blockers

No real account, upload, signed URL, paid cloud resource, deployment, automated score, Bunkai, team synchronization, or generative-image transfer. Before real upload, humans must decide minor/guardian policy, retention, file limits, region/budget, and grant invitation flow. WKF content is a 2026 baseline pending article-by-article human verification.
