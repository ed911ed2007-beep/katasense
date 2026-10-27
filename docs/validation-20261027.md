# 登入與資料庫串接驗證 — 2026-10-27

Repo：/home/edward/ai-lab/projects/katasense。Branch：feature/katasense-v2-knowledge。基線 HEAD：7730093，開始時工作樹乾淨；本輪修改留在本機，未 commit/push/部署，未連線使用者 Supabase。

使用者選擇「串接登入與資料庫」，確認已有專案並將自行設定 .env.local。本輪新增 Email／密碼登入／登出、SSR cookie 刷新與身份驗證、本人文字訓練紀錄新增／列表／詳情、repository interface、0002 migration、測試及 CI。公開註冊、帳號復原頁、私人影片、教練分享、AI 及部署未啟用。

| 檢查 | exit | 結果 |
|---|---:|---|
| npm install @supabase/ssr @supabase/supabase-js server-only | 0 | 459 packages installed；audit 0；鎖檔更新 |
| npm run lint 最終 | 0 | 無警告；最初 logout 未使用參數警告已修正 |
| npm run typecheck | 0 | 通過；最終 build 亦含 TypeScript 檢查 |
| npm run test 最終 | 0 | 6 files、21 tests |
| npm run build 最終（含表單配色修正） | 0 | 私人頁面 /dashboard、/sessions/new、/sessions/[id] 動態呈現 |
| npm run test:e2e | 0 | 14 條 demo 回歸測試，含登入未設定、三種寬度與鍵盤 |
| npm run test:e2e:auth 首次 | 1 | 4 pass；1 條 locator 命中兩個示範標籤，非功能失敗 |
| npm run test:e2e:auth 修正後 | 0 | 5 pass；以假本機 URL/key 驗證未登入導向、公開 demo、手機登入畫面 |
| node supabase/tests/run-local.mjs /tmp/katasense-sql-validation | 0 | PGlite 0.5.12：兩份 migrations 與 SQL RLS regression 通過 |
| git diff --check | 0 | 通過 |

SQL 測試實際拒絕：匿名讀取、另一個帳號讀取、偽造 athlete_id 新增、角色提權；同時確認本人 session/profile 可讀。測試內合成 user 於 transaction rollback。PGlite 省略 pgcrypto extension 並模擬 Supabase auth.users/auth.uid/roles；非實際 Supabase Auth/PostgREST 整合測試。官方 SSR 與 Email/password 文件已查閱，Next.js 行為依已安裝版本 docs 實作。

環境：Node v25.8.1、npm 11.16.0。Vitest 對此 Node 版本有 engine warning，但本輪實測通過；建議依 README 使用 Node 22.12+ 或 24 LTS。Playwright 使用已安裝 Chromium；NO_COLOR/FORCE_COLOR 警告不影響測試。沙箱因 .aws symlink 無法啟動，命令經原生權限提升執行，沒有更改該 symlink。

PASS：本輪本機程式、demo 相容、未登入頁面導向、表單驗證、隔離 SQL/RLS。
PARTIAL：真實登入與持久化已實作，待使用者設定既有 Supabase 專案及 migration；CI 已更新，尚未在 GitHub 執行。
NOT_VERIFIED：使用者專案的 Auth/session refresh/logout、PostgREST、多帳號與直接 API 隔離、實際 migration；影片/教練/AI 仍未啟用。原始 v1.0 規格及 WKF 條款驗收限制仍保留。

詳見 supabase-setup.md；設定後以合成帳號 A/B 執行登入→新增→重載→隔離→登出驗收。


## 保存更新

使用者於本輪要求 save，已將程式、migration、測試與文件納入本機 Git 保存。此節取代上方「未 commit」狀態；commit 識別以 git log 為準。未推送遠端，未部署，Supabase 專案仍待設定與實際驗收。
