# Iteration 1 Tasks

| Task | Dependencies | Outputs | Acceptance/tests | Status |
|---|---|---|---|---|
| KS-001 Bootstrap | requirements, ADR | Next config, scripts, env, README | install/dev/lint/typecheck/build | done |
| KS-002 Design system | UI spec | shell, tokens, responsive CSS | keyboard focus, 360/768/1440 | implemented; final E2E rerun pending |
| KS-003 Criteria | source matrix | list/detail pages | ten slugs, disclaimer | done |
| KS-004 Rules/kata | source matrix | source cards, local catalogue | URL/version/status visible | done |
| KS-005 Dashboard | spec | demo + empty states | mock labels | done |
| KS-006 Workbench | flow | placeholder/timeline | marker interaction | implemented; corrected E2E pending rerun |
| KS-007 Data/security | data model | SQL/RLS/threat model | negative matrix review | draft complete; DB not executed |
| KS-008 Quality/CI | test plan | tests/workflow/report | lint/typecheck/test/E2E/build | in progress: final E2E rerun pending |

## 第二版 — 2026-10-24

使用者已核准實作。每日內容、知識庫／詳情、Mock repository、儀表板與比較／表單原型已實作；本輪驗證見 `docs/validation-20261024.md`。原表 Iteration 1 狀態保留為歷史紀錄，不代表缺少原始規格的整體驗收。真實 DB／RLS／AI／影片仍未驗證且未啟用。

## 2026-10-27：登入／資料庫串接

已實作既有帳號登入／登出、Supabase 個人紀錄 repository、文字表單與 RLS migration。公開註冊、影片、AI 與部署未開放。使用者已有 Supabase 專案，將自行設定 .env.local。設定與雲端驗收待完成，見 docs/supabase-setup.md 與本輪驗證報告。
