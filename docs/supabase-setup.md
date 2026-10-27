# Supabase 登入與訓練紀錄設定

2026-10-27。使用者已核准登入與資料庫串接，已有 Supabase 專案，將自行在本機設定公開連線值。本輪程式支援既有 Email／密碼帳號登入、登出及個人文字訓練紀錄新增／列表／詳情；尚未連線使用者專案。

## 1. 確認資料庫

使用專用開發專案。若已有業務資料或同名 tables，先對照 schema，不能直接貼入 migration。`0001_iteration1_draft.sql` 建立全套基礎草案，`0002_auth_training.sql` 補上 title、自動 profile、所有資料表的 RLS 與本輪權限限制。必須先審查並依序執行兩份；不能只執行 0001。它們是首次建置 migration，不能重複執行。不要對既有專案執行 reset。

0002 會為既有 auth.users 補 profile，並為未來使用者建 profile。登入本身不接受客戶端指定角色；inactive tables 不授權 anon/authenticated。僅 profiles 的本人讀取，以及 training_sessions 的本人讀取／新增開放，更新／刪除／教練共享尚未開放。舊草案的教練 session 讀取 policy 已移除。沒有啟用 Storage 或私人影片。

## 2. 在專案根目錄建立 .env.local

```dotenv
NEXT_PUBLIC_APP_MODE=supabase
NEXT_PUBLIC_SUPABASE_URL=https://你的專案.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=你的公開publishable_key
```

舊專案的 `NEXT_PUBLIC_SUPABASE_ANON_KEY` 亦可使用；publishable key 優先。請勿放入 service_role、secret key 或資料庫密碼；本程式不需要管理員 key。`.env.local` 已列入 Git 忽略。`NEXT_PUBLIC_*` 會影響建置，因此更改設定後重啟 dev；正式建置需重新 build。

切換 `NEXT_PUBLIC_APP_MODE=demo` 可回到原示範體驗。Supabase 模式缺少設定時，私人頁面會導向未啟用登入畫面，不會回落顯示 mock 個人紀錄。

## 3. 帳號與登入

Supabase Authentication 啟用 Email／密碼登入，使用已建立且驗證的帳號；本輪不新增公開註冊、確認信 callback、重設密碼頁或未成年人流程。帳號開通／復原由管理者在既有 Supabase 流程處理。若專案只啟用 OAuth／magic link，需另外啟用 Email password provider 才能使用本登入頁。

```bash
npm ci
npm run dev
```

開啟 http://localhost:3000/login。完成登入後前往 `/dashboard` → 新增訓練 → 填名稱、日期、筆記 → 儲存 → 詳情 → 儀表板。`/sessions/demo` 始終保持公開且標示示範；不載入個人紀錄。`/compare` 仍為原有示範空容器。

## 4. 驗證

```bash
npm run lint
npm run typecheck
npm run test
npm run build
npm run test:e2e
npm run test:e2e:auth
```

前一組 E2E 使用 demo，後一組以假本機 Supabase 設定驗證未登入導向，兩組須依序執行，避免 Next dev build 目錄衝突。兩組均不建立真實帳號或呼叫你的雲端專案。

SQL regression 使用兩個合成 user，在交易內檢查本人讀取、profile 隔離、跨帳號拒讀、偽造擁有者拒寫、角色提權拒絕與匿名拒讀後 rollback。可在專用開發資料庫執行：

```bash
psql "$KATASENSE_TEST_DATABASE_URL" -v ON_ERROR_STOP=1 -f supabase/tests/auth_training.sql
```

本機若無 PostgreSQL，可獨立安裝 WASM 引擎重現本輪隔離測試：

```bash
npm install --prefix /tmp/katasense-sql-validation --no-audit --no-fund @electric-sql/pglite@0.5.12
node supabase/tests/run-local.mjs /tmp/katasense-sql-validation
```

PGlite 模擬 auth.users/auth.uid 與 roles，略過不支援的 pgcrypto extension（gen_random_uuid 為 PostgreSQL 內建）。這驗證 SQL/RLS 行為，不能等同 Supabase Auth、PostgREST、雲端權限設定已通過。

## 5. 專案設定完成後的驗收

請先在開發環境用合成測試帳號 A/B：A 建一筆紀錄，重新整理後仍存在；B 無法從列表、詳情 URL 或直接 Data API 取得 A 的資料；匿名無法讀寫；偽造 athlete_id 被 RLS 拒絕；登出後重新整理私人頁面要求登入。確認錯誤密碼、服務中斷、空紀錄、重複送出與過期 cookie 的體驗。正式 Supabase 測試尚待設定後執行，不得將本機 mock 測試當成雲端驗收。

參考：[Supabase SSR](https://supabase.com/docs/guides/auth/server-side/creating-a-client?framework=nextjs)、[Email／密碼登入](https://supabase.com/docs/guides/auth/passwords)。Next.js Proxy、cookies 與 Server Actions 依本專案 node_modules/next/dist/docs 文件實作。
