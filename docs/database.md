# Database Specification

The authoritative draft is `supabase/migrations/0001_iteration1_draft.sql`. All table and column names use snake_case; mutable domain tables include `created_at` and `updated_at` where applicable. Grants enforce a single pair and represent lifecycle through `pending|active|revoked|rejected`. Observations enforce `at_ms >= 0`; a trigger enforces `at_ms <= duration_ms` once a video duration exists.

RLS policies constrain training sessions/videos to owners and active coaches. Administrative service credentials remain server-only and are not a substitute for row authorization. This SQL is review-only and has not been applied to Supabase.


## 2026-10-27：登入與個人文字紀錄

本輪新增 0002_auth_training.sql，須接續 0001 並先對照現有 schema。只開放本人 profiles SELECT 與 training_sessions SELECT/INSERT。其他資料表無 anon/authenticated 權限；不執行影片流程。PGlite 隔離 SQL regression 已通過，Supabase 雲端未執行。詳見 supabase-setup.md。
