import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { SupabaseTrainingRepository } from "@/lib/supabase/training";
import { LogoutForm } from "@/components/auth/LogoutForm";
import { EmptyState } from "@/components/ui/EmptyState";
export async function PersonalDashboard() {
  const { client, user } = await requireUser();
  const records = await new SupabaseTrainingRepository(client, user.id).list();
  return <div className="page"><header className="page-header"><p className="eyebrow">YOUR PRACTICE</p><h1>我的訓練紀錄</h1><p>目前顯示最近 100 筆個人文字紀錄。</p><Link href="/sessions/new" className="button">＋ 新增訓練</Link></header><LogoutForm />{records.length ? <section aria-label="最近訓練">{records.map(record => <article className="demo-session" key={record.id}><div><h2>{record.title}</h2><p>{new Date(record.recorded_at).toLocaleDateString("zh-TW", { timeZone: "Asia/Taipei" })}</p></div><Link className="button button--secondary" href={`/sessions/${record.id}`}>檢視紀錄</Link></article>)}</section> : <EmptyState title="開始第一筆訓練紀錄" body="寫下練習內容與下次目標，方便日後回顧。" action="新增訓練" href="/sessions/new" />}<p>影片上傳、教練分享與 AI 分析尚未開放。</p></div>;
}
