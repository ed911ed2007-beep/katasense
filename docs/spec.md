# EARS Specification

| ID | Requirement | Acceptance |
|---|---|---|
| KS-SPEC-001 | THE SYSTEM SHALL expose `/`, `/criteria`, `/rules`, `/kata`, `/dashboard`, `/sessions/demo`, `/sessions/new`, and `/compare`. | Each route renders a labelled page and primary navigation. |
| KS-SPEC-002 | WHEN a visitor selects a criterion, THE SYSTEM SHALL show its Chinese/English name, training-oriented description, evidence status, and non-official disclaimer. | `/criteria/footwork` includes all four elements; ten valid slugs resolve. |
| KS-SPEC-003 | WHEN a rule/source is displayed, THE SYSTEM SHALL show organization, version, URL, and verification status. | The source card exposes an identifiable WKF PDF URL and `待逐條查核`. |
| KS-SPEC-004 | WHILE demo mode is active, THE SYSTEM SHALL mark every mock training record as `示範資料`. | Dashboard and workbench display the badge near mock content. |
| KS-SPEC-005 | IF no training history exists, THEN THE SYSTEM SHALL show an empty state and a non-uploading next action. | Empty dashboard mode and comparison page contain helpful copy and CTA. |
| KS-SPEC-006 | WHEN a user activates a timeline marker, THE SYSTEM SHALL update the selected manual observation and expose its timestamp. | Keyboard/click interaction selects a marker with `aria-pressed`. |
| KS-SPEC-007 | WHILE AI is disabled, THE SYSTEM SHALL omit inferred scores, confidence values, and pose results. | Tests reject prohibited AI labels in fixture output. |
| KS-SPEC-008 | IF a request lacks an active athlete-coach grant, THEN the proposed data layer SHALL deny private session, video, and annotation reads. | Migration includes owner/grant-based RLS and a negative test matrix. |
| KS-SPEC-009 | WHEN a user opens the new-session prototype, THE SYSTEM SHALL explain that real upload is unavailable and SHALL NOT accept a file. | Page has no file input and displays next-version notice. |
| KS-SPEC-010 | IF a slug or demo session does not exist, THEN THE SYSTEM SHALL return the framework not-found state. | Static params contain only approved criterion slugs; session page accepts only demo fixture. |
