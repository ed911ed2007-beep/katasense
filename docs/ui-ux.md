# UI/UX Specification

Tokens: navy `#101D33`, slate `#263954`, red `#D04A4A`, canvas `#F7F9FC`, cyan `#2F8D9A`. Status always includes text. System Chinese fonts precede Inter fallback. The shell uses semantic header/main/footer, skip link, visible `:focus-visible`, and touch targets of at least 44 px.

Desktop uses a bounded content area and adaptable card grids; under 760 px navigation wraps, cards become one column, and the workbench stacks video above annotations. No fixed pixel content width is allowed. The mock video area uses an explanatory placeholder, not a fake generated frame.

Required states: demo, empty, disabled upload, selected marker, pending source verification, and no-AI disclosure. Loading/error components are represented as reusable status panels for later repository integration.

## 第二版元件與流程

首頁：品牌敘事 → DailyFeature → KnowledgeCard 列表 → 十項觀察 → 訓練入口。深藍、紅、青色沿用既有品牌，採編輯式留白與文字層級，圖像由 CSS／文字組成。

KnowledgeExplorer 提供具標籤的搜尋、分類、清除及 role=status 結果數；Detail 提供麵包屑、練習步驟、限制、來源與相關內容。DailyFeature、KnowledgeCard 共用於列表、首頁、詳情及近七日回顧。

Dashboard 明確區分示範紀錄、待教練覆核及未啟用 AI。Compare 為雙欄空容器，手機改單欄。SessionPrototype 的必填欄位與同意勾選由原生驗證處理，完成後顯示未儲存訊息。未知 session 仍回傳 not-found，不構成真實授權機制。


## 2026-10-27：登入與個人文字紀錄

新增 LoginForm／LogoutForm、個人儀表板與文字 SessionForm，均有 pending 與錯誤狀態。demo 模式保留舊流程；supabase 模式的私人頁面未登入導向 /login，缺連線設定時顯示未啟用，不收集密碼。登入後紀錄為個人資料，不標成示範。
