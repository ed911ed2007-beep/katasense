# Database Specification

The authoritative draft is `supabase/migrations/0001_iteration1_draft.sql`. All table and column names use snake_case; mutable domain tables include `created_at` and `updated_at` where applicable. Grants enforce a single pair and represent lifecycle through `pending|active|revoked|rejected`. Observations enforce `at_ms >= 0`; a trigger enforces `at_ms <= duration_ms` once a video duration exists.

RLS policies constrain training sessions/videos to owners and active coaches. Administrative service credentials remain server-only and are not a substitute for row authorization. This SQL is review-only and has not been applied to Supabase.
