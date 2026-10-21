# Flow Design

## Public knowledge

Input: navigation or criterion slug. Processing: resolve immutable local reviewed/pending content. Output: page, source citation, evidence status, disclaimer. Invalid slug uses the Next.js not-found response. No permission is required and no personal data is processed.

## Demo dashboard

Input: local `demoMode` fixture. Processing: choose an empty state or mock summary. Output: labelled cards and navigation. A fixture error must render a retry-safe error state in a future repository adapter; no cloud fallback exists in Iteration 1.

## Manual workbench

Input: approved demo session ID and marker selection. Processing: client-local selection only. Output: selected timestamp, criterion, and sample coach note. No edits persist and no video is fetched. Invalid identifiers return not found.

## Future private-media authorization

```mermaid
flowchart LR
  A[Authenticated request] --> B{Owner?}
  B -- yes --> E[Issue short-lived signed URL]
  B -- no --> C{Active unrevoked grant?}
  C -- yes --> E
  C -- no --> D[403 and audit fact]
```

Authorization must be checked server-side immediately before URL issuance. Revocation blocks subsequent issuance; existing 60-second candidates remain a documented residual risk pending human approval.
