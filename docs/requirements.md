# KataSense Requirements

## Product and users

KataSense is a Traditional Chinese training-analysis workspace for visitors, karate athletes, authorized coaches, content reviewers, and security administrators. Iteration 1 is an offline-safe demonstration: public knowledge, explicitly marked mock training records, and a manual review workbench. It does not upload private video, authenticate real users, calculate WKF scores, or run AI.

## User stories

- As a visitor, I can inspect ten training observation criteria and trace every rules claim to its review status and source.
- As an athlete, I can see a clearly labelled demo dashboard and empty state without mistaking mock data for real analysis.
- As a coach, I can explore a placeholder video timeline and manual annotation workflow without accessing real video.
- As a reviewer, I can distinguish verified, pending, and design-inference content.
- As an administrator, I can review the proposed data model, RLS controls, and threat model before cloud activation.

## Priorities

- P0: KS-001–KS-008: application skeleton, accessible responsive shell, public criteria/rules/kata pages, demo dashboard, mock review workbench, migration/RLS draft, tests and CI.
- P1: KS-009–KS-010: disabled upload prototype with consent copy and a comparison empty state.
- P2: localization, richer charts, pose-analysis research only after validation.

## Non-functional requirements

- `zh-TW`; reserve English labels; strict TypeScript.
- Target WCAG 2.2 AA: visible focus, semantic landmarks, text status in addition to color, 4.5:1 normal-text contrast.
- No horizontal overflow at 360, 768, or 1440 px; content max-width 1280 px.
- Public pages may render on the server. Private media must never be public, cached into public HTML, or included in a sitemap.
- Every mock record says `示範資料`. No fabricated AI confidence, score, pose result, DOI, or official interpretation.

## Out of scope and blockers

No real account, upload, signed URL, paid cloud resource, deployment, automated score, Bunkai, team synchronization, or generative-image transfer. Before real upload, humans must decide minor/guardian policy, retention, file limits, region/budget, and grant invitation flow. WKF content is a 2026 baseline pending article-by-article human verification.

## 第二版：每日練習與知識平台（2026-10-24）

依使用者核准的第二版規劃，沿用現有程式，新增每日內容、知識庫、詳情頁及訓練總覽。資訊架構靈感來自隨附 guanyin 摘要；未宣稱已驗證該網站的技術或複製其品牌、素材、資料模型。

新增 /knowledge、/knowledge/[slug]、/daily、/kata/[slug]；保留既有路由。首頁依台北日期選取共用編輯練習內容，近七日回顧是確定性輪替，不是歷史發布紀錄。搜尋結合文字與分類，可重設及呈現空狀態。原型表單只做瀏覽器驗證與本機回饋，不送出或保存輸入。

第二版不啟用 Auth、影片、Supabase、AI 或部署。原始 v1.0 規格尚缺，WKF 資料保持待查核；本輪依使用者明確核准的第二版功能邊界實作，尚不能宣稱原規格整體驗收完成。


## 2026-10-27：登入與個人文字紀錄

使用者選擇「串接登入與資料庫」，並確認已有 Supabase 專案，將自行設定本機環境。這取代先前 Auth/DB 完全排除的範圍：本輪僅既有 Email／密碼帳號登入、登出及個人文字訓練紀錄新增／讀取。影片、教練共享、AI、公開註冊與正式部署未開放。
