# KataSense 第二版

繁體中文 Kata 每日練習、知識庫與人工回顧原型。沿用獨立 KataSense 品牌與資料；所有訓練紀錄均為示範資料。未啟用真實登入、影片上傳、資料庫或 AI 評分。

## 本機開啟

建議 Node 22.12+（22 LTS）或 Node 24 LTS，依鎖檔安裝：

```bash
npm ci
npm run dev
```

瀏覽 http://localhost:3000。Windows PowerShell 專案目錄為 `D:\Edward-Laptop\PRJ\katasense-20261023T130835Z-1-001\katasense`。Windows 與 WSL 請分別安裝依賴；node_modules 含平台原生套件，不能共用。鎖檔已存在。

入口：`/` 每日首頁、`/daily` 近七日主題、`/knowledge` 搜尋知識、`/criteria` 十項觀察、`/rules` 來源、`/kata` 示範目錄、`/dashboard` 示範儀表板、`/sessions/demo` 工作台、`/compare` 比較空狀態。

## 驗證

```bash
npm run lint
npm run typecheck
npm run test
npm run build
npx playwright install chromium
npm run test:e2e
```

Linux 若缺少瀏覽器系統函式庫，依 Playwright 官方安裝指引處理。請參閱 `docs/validation-20261024.md` 的實際結果與限制。

## 資料與安全

KnowledgeRepository／TrainingRepository 目前採 Mock adapter，沒有 Supabase 連線。每日內容按台北日期輪替平台編輯文章，不是個人化或 AI 建議。練習內容為 DESIGN_INFERENCE；官方資料保持待查核。SQL／RLS 是未執行草案。原始 v1.0 規格仍待提供。

真實帳號、私人影片、未成年流程、保存期限、教練授權、AI 驗證及 production 部署需另行核准。禁止提交憑證或私人素材。
