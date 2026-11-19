# KataSense 四語示範與驗證交接

2026-11-20，分支 `feature/katasense-v2-knowledge`。

- KataSense 應用目前提供繁中首頁。原始四語 HTML 可直接用瀏覽器開啟，或以 `python3 -m http.server 3103 --bind 127.0.0.1 --directory docs/previews` 啟動，再開啟 `http://127.0.0.1:3103/karate_multi_language_demo.html`。原稿透過 CDN 載入樣式、圖示與字型。
- 原始 HTML 已用 Chromium 實際驗證繁中、英文、日文、韓文切換。四語切換尚未整合至 KataSense 應用。
- KataSense 可用 `NEXT_PUBLIC_APP_MODE=demo npm run build` 建置，再以 `NEXT_PUBLIC_APP_MODE=demo npx next start --hostname 127.0.0.1 --port 3102` 預覽。
- 本機 lint、型別檢查、23 項單元測試、production build、14 項公開 E2E（獨立連接埠、production build）、5 項模擬登入導向 E2E 及 PGlite 的 migration／RLS 測試已通過。Next.js 安全警示仍待處理。
- 真實 Supabase 登入、持久化與雙帳號隔離待設定後驗收。見 [Supabase 設定與驗收](supabase-setup.md)。
