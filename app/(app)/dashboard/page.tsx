export const dynamic = "force-dynamic";
import { appMode } from "@/lib/supabase/config";
import { PersonalDashboard } from "@/components/training/PersonalDashboard";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { EmptyState } from "@/components/ui/EmptyState";
import { trainingRepository } from "@/lib/training";
export const metadata = { title: "訓練儀表板｜KataSense" };
export default async function DashboardPage() {
  if (appMode() === "supabase") return <PersonalDashboard />;
  const sessions = await trainingRepository.list();
  return <div className="page"><header className="page-header page-header--row"><div><p className="eyebrow">YOUR PRACTICE, IN CONTEXT</p><Badge tone="demo">示範資料</Badge><h1>每一次回顧，<br />都是下一次的起點。</h1><p>以人工觀察整理練習脈絡。帳號、私人影片與 AI 分析尚未啟用。</p></div><Link className="button" href="/sessions/new">＋ 新增訓練原型</Link></header><div className="stats"><article><span>示範訓練</span><strong>{sessions.length}</strong><small>示範資料</small></article><article><span>人工觀察筆記</span><strong>{sessions.reduce((sum, session) => sum + session.observationCount, 0)}</strong><small>示範資料</small></article><article><span>AI 分析</span><strong>未啟用</strong><small>尚無模型結果</small></article></div><section><h2>最近訓練</h2>{sessions.map(session => <article className="demo-session" key={session.id}><div><Badge tone="demo">{session.label}</Badge><h3>{session.title}</h3><p>{session.recordedAt} · Kata 待覆核 · 無真實影片</p></div><Link className="button button--secondary" href={`/sessions/${session.id}`}>檢視工作台</Link></article>)}</section><div className="knowledge-detail"><section className="knowledge-card"><p className="eyebrow">HUMAN REVIEW</p><h2>待教練覆核</h2><p>尚無真實回饋。示範筆記不是已發布的教練判讀。</p><Link className="text-link" href="/knowledge/useful-feedback">了解如何整理回饋 →</Link></section><section className="knowledge-card"><p className="eyebrow">AI ANALYSIS</p><h2>分析結果尚未提供</h2><p>啟用模型前需完成資料授權、驗證設計與教練覆核流程。</p></section></div><EmptyState title="真實訓練仍是空的" body="私人影片與帳號尚未開放。先從知識庫選擇一個觀察主題。" action="探索練習知識" href="/knowledge" /><p><Link className="text-link" href="/compare">開啟訓練比較 →</Link></p></div>;
}
