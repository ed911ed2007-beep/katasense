# Data Model

The normalized MVP draft contains `profiles`, `user_roles`, `athlete_coach_grants`, `kata_catalog`, `rule_sources`, `criteria`, `rule_references`, `training_sessions`, `training_videos`, `video_consents`, `manual_observations`, `review_decisions`, and append-oriented `audit_events`. UUID primary keys, explicit foreign keys, check constraints, timestamps, and access indexes are defined in the draft migration. Video object keys are private references; permanent public URLs are prohibited.

Retention is unresolved and therefore no destructive cleanup job is activated. `pose_runs`, `pose_landmarks`, and `derived_metrics` are intentionally absent until model/camera/evidence policies exist.
