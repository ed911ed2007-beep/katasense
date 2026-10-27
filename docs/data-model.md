# Data Model

The normalized MVP draft contains `profiles`, `user_roles`, `athlete_coach_grants`, `kata_catalog`, `rule_sources`, `criteria`, `rule_references`, `training_sessions`, `training_videos`, `video_consents`, `manual_observations`, `review_decisions`, and append-oriented `audit_events`. UUID primary keys, explicit foreign keys, check constraints, timestamps, and access indexes are defined in the draft migration. Video object keys are private references; permanent public URLs are prohibited.

Retention is unresolved and therefore no destructive cleanup job is activated. `pose_runs`, `pose_landmarks`, and `derived_metrics` are intentionally absent until model/camera/evidence policies exist.

## 第二版本機內容模型

`KnowledgeArticle` 包含 slug、標題、分類、摘要、建議分鐘、criterionSlugs、練習步驟、限制、evidenceStatus 與 source（title/version/article/checkedAt/officialSource）。平台編輯內容為 DESIGN_INFERENCE，沒有官方條款或已查核日期。

`KnowledgeRepository.list/find` 與 `TrainingRepository.list` 為資料介面；Mock adapters 每次回傳獨立資料，畫面不直接持有訓練 fixture。Future Supabase Adapter 應實作相同介面，必須另行加入伺服器授權與資料驗證；目前未實作或連接。Daily selection 為日期／文章索引的衍生結果，不需假造發布資料表。

既有 SQL migration、RLS 與私人影片模型保留，沒有變更／執行。資料庫安全仍 NOT_VERIFIED。


## 2026-10-27：登入與個人文字紀錄

新增 PersonalTrainingRepository，使用 TrainingRecord，與 DemoSession 介面分開以避免把個人紀錄標成示範。Supabase adapter 使用既有 training_sessions 新增 title 欄位，保留 athlete_id/recorded_at/notes。日期以台北午夜儲存 UTC。0002 在 0001 後開啟所有 draft table RLS、撤回非本輪功能的資料權限、移除教練 session 讀取、補上本人新增與 profile trigger/backfill。實際雲端仍 NOT_VERIFIED。
