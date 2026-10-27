# KataSense 第二版

繁體中文 Kata 每日練習、知識庫與人工回顧原型。沿用獨立 KataSense 品牌與資料；預設模式的訓練紀錄均為示範資料。預設使用示範模式；另可設定 Supabase 登入與個人文字訓練紀錄。影片上傳與 AI 評分尚未開放。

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

示範模式採 Mock adapter；Supabase 模式透過伺服器驗證與本人 RLS 存取個人訓練紀錄。每日內容按台北日期輪替平台編輯文章，不是個人化或 AI 建議。練習內容為 DESIGN_INFERENCE；官方資料保持待查核。SQL／RLS 已做本機隔離測試，尚未套用至使用者的 Supabase 專案。原始 v1.0 規格仍待提供。

本輪已核准登入與資料庫串接；私人影片、未成年流程、保存期限、教練授權、AI 驗證及 production 部署仍未開放。禁止提交憑證或私人素材。

## 登入與資料庫

設定步驟、migration 順序與驗收限制見 [Supabase 接線文件](docs/supabase-setup.md)。新增 `/login`；設定完成後 `/dashboard` 與 `/sessions/new` 使用個人資料。雲端 migration 與真實 Auth 驗證尚未執行。
