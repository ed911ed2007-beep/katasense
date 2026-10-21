# Threat Model

Protected assets are private video, consent, coach notes, user identity, signed URLs, service credentials, and audit integrity. Main threats: IDOR, stale grant access, leaked signed URL, public caching, unsafe upload/MIME spoofing, oversized files, CSRF/session abuse, privilege escalation, sensitive logging, orphaned storage, and mock-to-production confusion.

Controls: database RLS plus server authorization; owner/active-grant check immediately before a short-TTL URL; private buckets; verified content type and limits; rate limiting; framework session/CSRF practices; append-oriented sanitized audit events; compensating cleanup; no browser service role; no public caching/sitemap; and a hard demo adapter boundary.

Negative matrix: anonymous→session deny; unrelated athlete→video deny; revoked coach→signed URL deny; coach→role mutation deny; admin→private video deny by default; negative/out-of-duration marker→write deny. Residual decisions: minor consent, retention, upload limits, region, and grant workflow.
