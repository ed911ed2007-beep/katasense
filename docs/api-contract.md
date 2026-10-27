# API Contract (future, inactive)

Iteration 1 exposes no application API. This contract freezes the future signed-URL authorization boundary without activating it.

`POST /api/v1/videos/{video_id}/signed-url` requires an authenticated owner or coach with an active, unrevoked grant. Success `200`: `{ "success": true, "data": { "url": "<redacted>", "expires_in": 60 } }`. Forbidden `403`: `{ "success": false, "error": { "code": "FORBIDDEN", "message": "沒有此影片的存取權限" } }`. The server rechecks database authorization immediately before signing; it never logs or persists the URL.

`POST /api/v1/videos/{video_id}/observations` requires an authorized coach. Body: `{criterion_code, at_ms, note}`. Success `201`. Invalid negative/out-of-duration timestamp returns `422 VALIDATION_ERROR`; revoked grant returns `403 FORBIDDEN`.


## 2026-10-27：登入與個人文字紀錄

新增內部 Next Server Actions login/logout/createSession；不是公開版本化 REST API。createSession 從 requireUser 身份取得 athlete_id，驗證 title/date/notes 後 insert，成功導向私人詳情。原影片 API 仍未開放。
