# Acceptance Tests

1. Visit `/criteria`, select 步法, and see Chinese/English names, source status, and a non-official disclaimer.
2. Visit `/rules` and see the identifiable 2026 WKF URL, version, and pending verification label.
3. Visit `/dashboard` and see both empty guidance and any sample record marked `示範資料`.
4. At 360/768/1440 px, `/`, `/rules`, and `/sessions/demo` have no horizontal overflow and preserve primary actions.
5. Activate timeline markers by mouse and keyboard; the selected timestamp and note update.
6. Search rendered fixtures for invented AI score/confidence/pose results; find none.
7. Review migration policies: anonymous/unrelated/revoked access is denied at the row layer.
8. Visit `/sessions/new`; no file input exists and the next-version notice is visible.

## 第二版自動驗收

- 每日首頁能進入含練習步驟、限制與來源狀態的詳情。
- 知識搜尋與分類同時生效；空結果可清除篩選。
- 台北午夜日期、每日輪替一致性、空內容與未知文章皆有單元測試。
- 儀表板顯示 AI 未啟用及真實紀錄空狀態。
- 未知 session 不展示示範工作台（僅 UI 測試，非真實權限驗收）。
- 表單必填與同意完成後只顯示本機確認，影片上傳保持 disabled。
- 360／768／1440px 檢查首頁、列表、詳情、儀表板、比較、工作台無水平溢出。
- 搜尋、分類與清除以鍵盤操作測試。完整 WCAG AA 審核尚未進行。


## 2026-10-27：登入與個人文字紀錄

新增 21 個總計單元測試（登入成功／失敗／未設定／偽造身份拒絕、資料範圍、日期與長度），14 條 demo E2E，另 5 條假設定 Auth E2E 驗證未登入私人頁面導向與公開 demo。supabase/tests/auth_training.sql 用 PostgreSQL 檢查真實 SQL policy；本輪在 PGlite 執行，非 Supabase 雲端驗收。
