# System Design

## Architecture

Next.js App Router renders public pages and local mock member pages. `lib/content.ts` is the immutable demo repository. Reusable server components provide layout/cards; only the timeline is a client component. No API, auth connection, storage request, or database connection is active in Iteration 1.

```mermaid
flowchart TD
  Pages[App Router pages] --> UI[Accessible UI components]
  Pages --> Repo[Local typed demo repository]
  Timeline[Client timeline] --> Repo
  FutureAPI[Future server API] -. inactive .-> Supabase[(Supabase Auth/Postgres/Private Storage)]
```

## Contracts and errors

Future APIs use `{success,data?,meta?,error?}`. Proposed error codes are `AUTH_REQUIRED` (401), `FORBIDDEN` (403), `NOT_FOUND` (404), `VALIDATION_ERROR` (422), `CONFLICT` (409), and `INTERNAL_ERROR` (500). No live API is implemented because authentication and media policy decisions are blocked.

## Security and observability

Security headers are set by Next config. Secrets remain server-only; service role is never exposed to the browser. Private routes must opt out of public cache when implemented. Future logs store request IDs and non-sensitive audit facts, never signed URLs, notes, video paths, or keys. See `threat-model.md` and migration comments.

## External dependencies

Next.js, React, TypeScript, ESLint, Vitest, Testing Library, and Playwright. Supabase and Vercel are design targets only. Package installation is currently expected from an approved registry or a reviewed artifact bundle; TLS bypass and unknown mirrors are forbidden.
