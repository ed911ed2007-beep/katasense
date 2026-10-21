# Deployment Plan

Iteration 1 is local-only and must not be deployed. Development requires Node 20+ and an approved package source. Copy `.env.example` only when a future Supabase project is approved; never expose the service role through `NEXT_PUBLIC_*`.

Future environments are development, staging, and production with separate Supabase projects and secrets. CI gates lint/typecheck/unit/E2E/build before deployment. Migrations run after reviewed backup and staging verification. Rollback redeploys the prior immutable artifact and uses a reviewed forward migration; destructive schema rollback is not automatic. Health, structured server logs, and alerts must be added before launch.
