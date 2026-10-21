import { EmptyState } from "@/components/ui/EmptyState";
export const metadata = { title: "訓練比較" };
export default function ComparePage() { return <div className="page"><header className="page-header"><p className="eyebrow">COMPARE</p><h1>訓練比較</h1><p>只比較真實且獲授權的歷史資料；不會用假趨勢填滿畫面。</p></header><EmptyState title="還沒有可比較的訓練" body="至少需要兩筆真實訓練紀錄。Iteration 1 不接受影片，因此不顯示虛構趨勢。" action="返回儀表板" href="/dashboard" /></div>; }
