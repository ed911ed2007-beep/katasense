# KataSense｜Codex 接續開發任務單

版本：v1.2（2026-10-23）\
任務狀態：**待 Codex 讀取實際 Repository、確認基線後執行；未經驗證，不視為完成**\
產品方向：**B｜AI 空手道 Kata 智慧訓練分析平台**

## 1. 文件檢視結論與來源優先級

已檢視以下本次環境實際可讀的檔案：

1. `KataSense_專案開發規格_Codex.md`（v1.0，約定整體產品邊界、WKF 規則、技術路線）
2. `KataSense_Phase1_Codex_Implementation.md`（v1.1，UI/UX、資料模型、KS-001～KS-010、測試）
3. `KataSense_Phase1_UI_Prototype.html`（靜態示範原型；不得等同可用產品）
4. `guanyin_reverse_engineering_personal_website_summary.md`（本次上傳，提供五層平台思維）

**尚未驗證**：KataSense 真實程式碼、GitHub repository URL/branch/最新 commit、KS-001～KS-010 實際完成狀態、CI 結果、Supabase 設定、部署狀態；不得從文件推定已完成。

### 來源優先順序

1. 在 **KataSense 實際 repo** 中的 `AGENTS.md`、版本化規格及最新驗證報告（Codex 必須讀取）。
2. 本文件與兩份 KataSense 規格（若衝突，建立 ADR 並提交使用者決策）。
3. `guanyin_reverse_engineering_personal_website_summary.md` 僅作「架構設計參考」，不可當作 KataSense 的功能需求或證明 guanyin.tw 真實技術棧。
4. WKF 官方規則與官方技術文件需逐條核對版本、條款、來源及查核日期。

> 若 Codex 所在工作目錄為 `ai-collaboration-governance` 治理 repo，**不可將整個 KataSense Web App 直接建立在治理 repo 根目錄**。KataSense 程式應置於獨立 repo；治理 repo 只存必要、已核准、無敏感內容的治理索引與交接紀錄。請先查明實際 repo。

## 2. 由逆向工程摘要轉換的產品設計

| guanyin 文件觀念 | KataSense 的合理轉譯 | 優先期程 |
|---|---|---|
| Presentation / Reusable Components | 深藍科技風格、RWD、首頁、規則、訓練工作台、共用元件 | Iteration 1 |
| Structured Knowledge Base | Kata 名錄、十項觀察面向、WKF 條款、版本、查核狀態與關聯 | Iteration 1 |
| Dynamic Content Engine | 最近訓練、待覆核回饋、選手個人訓練歷程（只顯示授權資料） | Mock 先行；後續接 DB |
| AI Agent Operation | 未來讀取經同意的分析結果，產生**待教練審核**的訓練建議 | Phase 3；本輪禁止上線 |
| GitHub / Cloud Deployment | Issue→branch→PR→CI→人工審核→Preview；正式部署另行核准 | CI 本輪；部署後續 |
| Human Governance | WKF 來源查核、教練核准、使用者授權、可稽核操作 | 全階段 |

**明確排除**：本專案不是 Edward Portfolio／Digital Garden；不得建立 `/about`、`/research`、`/ai-lab` 等無關頁面，不得把個人網站的 `projects/research/notes` schema 套入 KataSense。不能因新摘要建議「先不用資料庫」就刪除既有 Supabase/RLS 設計：本輪可只製作草稿、下一輪再實際接線。

## 3. Codex 可直接執行的正式任務

### 任務：
接續 KataSense B 方案，**先做 Repo Preflight + Gap Analysis**，以實際現況完成或補齊 **Iteration 1 的 KS-001～KS-008**；若均已驗收，才接續 **KS-009／KS-010** 的靜態互動原型。以本次逆向工程摘要補強知識庫、動態內容介面與人工治理設計，**不提前執行 AI 推論或正式資料上線**。

### 目標：
- 交付可在本地啟動的 Next.js / React / TypeScript / Tailwind 網站。
- 提供首頁、WKF 規則來源頁、十項評估知識頁、Kata 目錄（僅顯示已查核或明確待查核資料）、訓練 Mock 儀表板、影片工作台原型。
- 建立結構化 WKF 規則資料與來源證據欄位，區分 `OFFICIAL_VERIFIED`、`RESEARCH_VERIFIED`、`DESIGN_INFERENCE`、`UNVALIDATED`；未實際核對前不能標成 verified。
- 建立可替換 Mock Adapter / Future Supabase Adapter 的 repository interface，避免畫面與資料存取耦合。
- 保留選手授權、教練人工審核、私人影片與存取紀錄的資料庫設計；目前只建 schema/RLS migration 草案，不操作正式資料。
- 建立測試、CI、文件、可審查 diff 與交接報告。

### 允許修改：
**以 Codex 先確認的 KataSense 專案 repo 為限**：
- `app/` 或 `src/app/`
- `components/`、`lib/`、`content/`（依 repo 既有結構選擇，不重複建置）
- `public/`（僅自製或具合法授權素材）
- `supabase/migrations/`（草案）
- `docs/`（requirements、architecture、ui-ux、data-model、wkf-source-matrix、threat-model、acceptance-tests、adr）
- `tests/`、`.github/workflows/`、`README.md`、`.env.example`、`package.json` 與必要設定
- KataSense repo 既有 `tasks/ACTIVE.md`、`handoffs/CURRENT_HANDOFF.md`、`reports/latest-validation.md`（若不存在則依該 repo 治理規範建立）。

### 禁止修改：
- 禁止改動無關 repo，尤其不得把 KataSense 程式直接寫進 `ai-collaboration-governance` 治理 repo。
- 禁止覆寫未提交變更；不得使用 `git reset --hard`、`git clean -fd`、強制 push 或未核准 rebase。
- 禁止建立真實選手帳號、處理或上傳真實私人影片、未成年人素材、公司／客戶資料或其他敏感資料。
- 禁止提交密碼、Token、API key、private key、`.env.local` 或私人影片。
- 禁止連線正式 Supabase、建立付費雲端資源、正式發布 Vercel 或執行 destructive DB migration。
- 禁止把 Mock 評分稱為 WKF 官方分數，或把未驗證 AI 量測宣稱成裁判判決。
- 禁止自行把 2026 WKF 圖片內容當作經查核的唯一官方規則；逐條核對並保留來源矩陣。
- 禁止無人工覆核的 AI 自動訓練建議發布。

### 必讀檔案：
Codex 在任何變更前依序讀取**實際工作 repo**：
1. `AGENTS.md`（若不存在，記錄缺漏，查詢上層工作目錄是否有適用指示）
2. `PROJECT_BRIEF.md`（若有）
3. `SYNC_PROTOCOL.md`（若有）
4. `tasks/ACTIVE.md`（若有）
5. `handoffs/CURRENT_HANDOFF.md`（若有）
6. `reports/latest-validation.md`（若有）
7. `KataSense_專案開發規格_Codex.md`
8. `KataSense_Phase1_Codex_Implementation.md`
9. `KataSense_Phase1_UI_Prototype.html`
10. `guanyin_reverse_engineering_personal_website_summary.md`

若上述專案文件尚未放入 repo，先詢問使用者將附件放進 `docs/spec/`，或從任務單隨附檔案匯入；**不得假稱已讀取或自行猜測內容**。

### 執行步驟與開發順序：

**Gate 0｜Preflight（不可跳過）**
- 檢查 `pwd`、`git remote -v`、`git branch --show-current`、`git status --short`、最近 commit、現有 scripts 與依賴。
- 整理 KS-001～KS-010 現況為 `PASS / PARTIAL / TODO / BLOCKED / NOT_VERIFIED`，每筆需附檔案與測試證據。
- 若 repo 有未提交變更，先避開其範圍；若與任務衝突，停止受影響項目並在交接回報。
- 產出 `docs/iteration-1-gap-analysis.md`，標出僅需補齊之處，避免重做。

**Gate 1｜資料與版面**
- KS-001：本地專案骨架、鎖檔、環境樣板與文件；若現有 Next.js 專案已存在，優先沿用而非重建。
- KS-002：AppShell、Header、Sidebar、Footer、Breadcrumb、CriterionCard、SourceCitation、EmptyState、Loading/Error state；RWD 與鍵盤可達性。
- KS-003：`/`、`/criteria`、`/criteria/[slug]` 的十項標準與證據狀態顯示；不得內建未驗證量化分數。
- KS-004：`/rules`、`/kata`；建立型別化資料格式（`id, title, official_source, version, article, checked_at, evidence_status`）；不存在資料時顯示「待查核」。
- KS-005：`/dashboard` 使用 Mock repository adapter，顯示最近訓練／待覆核／空狀態；所有展示數據標示「示範資料」。
- KS-006：`/sessions/[id]` 以 mock 影片 placeholder、時間軸、時間戳記註解與十項面向建立互動；禁止聲稱真實 AI 分析。

**Gate 2｜資料模型、安全與測試**
- KS-007：完成 ERD 與 draft migrations：`profiles`、`user_roles`、`athlete_coach_grants`、`kata_catalog`、`rule_sources`、`criteria`、`training_sessions`、`training_videos`、`manual_observations`、`review_decisions`、`audit_events`。規劃 RLS：選手僅可讀取自身資料；教練僅可讀取有效明確授權範圍；管理員不預設可看私人影片；撤銷授權後不可新核發 signed URL。
- 建立授權矩陣與 RLS 負向測試清單；本輪 **SQL 文件審查 ≠ 真實 Supabase 安全通過**。
- KS-008：Vitest／Playwright、GitHub Actions；覆蓋公開指標、規則來源、Mock 訓練頁及無權限／空資料狀態；失敗則保留失敗證據。

**Gate 3｜只有 Gate 1/2 驗收通過才做**
- KS-009：`/sessions/new`，僅表單驗證與同意 UI，禁止真實上傳。
- KS-010：`/compare`，雙欄比較容器、空狀態及示範標示，不展示虛構的 AI 趨勢。

**Gate 4｜整理工程治理**
- 開立或更新 GitHub Issues、feature branch 與 PR 草稿；未取得使用者發布授權時，不合併 `main`、不推正式網站。
- 回寫範圍內的 `tasks/ACTIVE.md`、`handoffs/CURRENT_HANDOFF.md`、`reports/latest-validation.md`。若 repo 沒有相關治理文件，寫入 `docs/handoff-YYYYMMDD.md` 與 `docs/validation-YYYYMMDD.md` 並在交接註明差異。
- 若後續需同步到 `ai-collaboration-governance`，**另開核准任務**，只寫治理摘要與 KataSense repo 指標，不搬移私人資料、程式全量或影片。

### 驗收條件：
- KS-001～KS-008 每一項有對應檔案、執行結果及 `PASS/PARTIAL/FAIL/BLOCKED`，不可只因檔案存在就宣稱完成。
- `npm run lint`、`npm run typecheck`、`npm run test`、`npm run build` 執行成功；`npm run test:e2e` 能在適當測試環境成功運行（若缺 browser 依賴則記錄 blocker，不得視為 pass）。
- 手機 360px、平板 768px、桌機 1440px 的主要流程無水平溢出，重要操作可鍵盤操作，文字達 WCAG AA 方向。
- 十個評估面向完整，中英文對應、條款來源與查核狀態可見；使用者能明確知道這不是官方逐項計分。
- 所有 mock 訓練數據與 mock 影片均有可見標示，沒有虛構 AI 分析／信心值。
- 必要資料模型、RLS 授權矩陣、濫用案例與 SQL 草案齊備，尚未實際連接資料庫則必須標明 `NOT_VERIFIED`。
- 網站首頁、規則頁、影片工作台至少 3 條 E2E happy path；另有一條空狀態及一條授權拒絕 UI 測試。
- 本輪不寫入任何真實私人影片；不建立任何正式環境或付費服務。
- Review diff、查無憑證或私人素材，保存 git branch / commit / 執行指令 / exit code / 失敗項目。

### 驗證命令：
```bash
pwd
git remote -v
git status --short --branch
git log -1 --oneline
npm ci
npm run lint
npm run typecheck
npm run test
npm run build
npm run test:e2e
git diff --check
git status --short --branch
git ls-files --others --exclude-standard
```
若 package.json 實際 scripts 與以上不同，先盤點後建立或依既有架構調整，不能假裝已執行；不能在沒有 Node/npm 或 Browser 的情況下標示 PASS。

### 完成後需更新：
- `docs/iteration-1-gap-analysis.md`
- `docs/requirements.md`、`docs/ui-ux.md`、`docs/data-model.md`
- `docs/wkf-source-matrix.md`、`docs/threat-model.md`、`docs/acceptance-tests.md`
- `docs/adr/`（只在有架構或規格衝突時）
- `README.md`
- `tasks/ACTIVE.md`、`handoffs/CURRENT_HANDOFF.md`、`reports/latest-validation.md`（若 repo 已採用此治理形式）
- 最終回報：`repo / branch / commit / changed files / PASS-PARTIAL-FAIL-BLOCKED / tests with exit codes / risks / next tasks`

## 4. 專案決策閘門

在啟用真實 Supabase Auth、私有影片上傳、教練授權及 AI 分析前，需使用者另行核准：
1. 是否允許未成年選手，以及監護人同意流程。
2. 影片保存期限、刪除機制、部署區域與雲端費用預算。
3. 教練授權與撤銷流程及審計保留期限。
4. AI 分析模型之用途、實驗驗證設計、教練覆核責任。

## 5. 給 Codex CLI / App 的啟動指令（可直接複製）

```text
你是 KataSense 專案的資深全端工程師與驗證負責人。
先讀取 KataSense_Codex_Continuation_20261023.md 及列出的必讀文件，並先確認目前工作目錄是不是 KataSense repo。
依 Gate 0 → Gate 1 → Gate 2 → Gate 3 → Gate 4 執行。先產出 docs/iteration-1-gap-analysis.md，對 KS-001～KS-010 每項以可查證證據標示狀態，只補上缺漏的實作，禁止重複開發已驗收功能。
請保持 B 方案 AI 輔助訓練定位：本輪只有結構化 WKF 知識庫、可操作 UI、mock 資料、schema/RLS 草案、測試與治理文件。不得啟用真實影片上傳、正式資料庫、AI 自動計分、付費資源或 production 部署。
請遵守任務單的「允許修改／禁止修改／驗收條件／驗證命令／完成後需更新」，用繁體中文回報完成項目、未完成項目、實際測試 exit code、修改檔案、Git 分支/commit 及下一步。
若 repo 與文件衝突，先建立 ADR 草案並標示 BLOCKED，禁止猜測、覆寫或聲稱完成。
```
