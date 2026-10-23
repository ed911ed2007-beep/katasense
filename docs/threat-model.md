# Threat Model

Protected assets are private video, consent, coach notes, user identity, signed URLs, service credentials, and audit integrity. Main threats: IDOR, stale grant access, leaked signed URL, public caching, unsafe upload/MIME spoofing, oversized files, CSRF/session abuse, privilege escalation, sensitive logging, orphaned storage, and mock-to-production confusion.

Controls: database RLS plus server authorization; owner/active-grant check immediately before a short-TTL URL; private buckets; verified content type and limits; rate limiting; framework session/CSRF practices; append-oriented sanitized audit events; compensating cleanup; no browser service role; no public caching/sitemap; and a hard demo adapter boundary.

Negative matrix: anonymous→session deny; unrelated athlete→video deny; revoked coach→signed URL deny; coach→role mutation deny; admin→private video deny by default; negative/out-of-duration marker→write deny. Residual decisions: minor consent, retention, upload limits, region, and grant workflow.

## 第二版邊界補充

知識搜尋只在收到的本機文章陣列中運算，沒有外部請求。文章文字由 React escape，沒有 HTML 注入或外部素材。表單不含檔案欄位、不提交網路請求、不寫 localStorage；瀏覽器自身自動填寫不由本原型控制。

未知 session 顯示 not-found 是 UI 邊界測試，不能等同 RLS、登入或撤權驗證。示範訓練不是私人資料；真正 Supabase Adapter／signed URL／影片存取仍須完成既有安全閘門。
