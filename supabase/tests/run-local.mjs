// Install @electric-sql/pglite in an isolated directory; pass its prefix as argv[2].
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
const prefix = process.argv[2];
if (!prefix) throw new Error("Usage: node supabase/tests/run-local.mjs <pglite-install-prefix>");
const require = createRequire(resolve(prefix, "package.json"));
const { PGlite } = require("@electric-sql/pglite");
const db = new PGlite();
const read = name => readFileSync(new URL(name, import.meta.url), "utf8");
try {
  await db.exec(`create role anon nologin; create role authenticated nologin; create schema auth;
    create table auth.users (id uuid primary key);
    create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
    grant usage on schema auth to anon, authenticated;
    grant execute on function auth.uid() to anon, authenticated;`);
  // PGlite lacks pgcrypto. gen_random_uuid() is built into PostgreSQL.
  await db.exec(read("../migrations/0001_iteration1_draft.sql").replace("create extension if not exists pgcrypto;", ""));
  await db.exec(read("../migrations/0002_auth_training.sql"));
  await db.exec(read("auth_training.sql"));
  console.log("PASS: isolated PostgreSQL migrations and owner/anonymous/cross-user/privilege RLS tests. Supabase Auth emulated; pgcrypto extension omitted.");
} finally { await db.close(); }
