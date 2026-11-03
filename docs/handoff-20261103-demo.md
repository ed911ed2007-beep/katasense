# 首頁 demo — 2026-11-03

依使用者選項 1，以 Downloads/karate_multi_language_demo.html 為視覺基準完成繁中首頁：白色導覽、深灰點陣 hero、紅色 CTA、今日卡片、技術分類、AI 規劃、活動與頁尾。使用 KataSense 品牌。首頁採 HomeDemo；AppShell 以路徑保留其他頁既有外框。未新增依賴或 CDN。

今日精選沿用知識 repository 與台北日期。分類可切換；組手與段級顯示籌備狀態。四語切換是下一階段，當前只有繁中；語系文字不是可點擊按鈕。活動沒有虛構日期；AI/姿態分析清楚標示未啟用。知識庫、登入、儀表板、工作台等入口連至既有頁。

驗證：lint、typecheck、23 項單元測試、build、diff --check 通過。E2E 首次 13/14，因原「開始今日練習」入口名稱變更；恢復名稱後 14/14 通過。另以 Chromium 手動腳本確認分類空狀態、全部分類恢復、手機選單、390/1440 寬無橫向溢位，輸出 docs/previews/demo-home-desktop.png 與 demo-home-mobile.png。WSL 缺少中文字型，從既有 Windows 字型安裝至使用者字型目錄供截圖；未將 Windows 字型放入專案。

保留原有未提交 SessionForm 修正、測試、10/29 handoff 與 direction 文件。未提交、推送或部署。下一步：檢視首頁版型，再實作完整四語切換及內容審校。
