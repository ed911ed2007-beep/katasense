import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { EmptyState } from "@/components/ui/EmptyState";
export const metadata = { title: "儀表板示範" };
export default function DashboardPage() { return <div className="page"><header className="page-header page-header--row"><div><Badge tone="demo">示範資料</Badge><h1>我的訓練</h1><p>尚未連接帳號或真實訓練資料。</p></div><Link className="button" href="/sessions/new">＋ 新增訓練</Link></header><div className="stats"><article><span>近期訓練</span><strong>1</strong><small>示範資料</small></article><article><span>待教練回饋</span><strong>0</strong><small>示範資料</small></article><article><span>本月練習</span><strong>1</strong><small>示範資料</small></article></div><section className="demo-session"><div><Badge tone="demo">示範資料</Badge><h2>工作台互動範例</h2><p>2026-10-19 · Kata 名稱待來源覆核 · 無真實影片</p></div><Link className="button button--secondary" href="/sessions/demo">檢視</Link></section><EmptyState title="真實訓練仍是空的" body="私人影片與帳號功能尚未啟用。你可以先查看不會上傳資料的表單原型。" /></div>; }
