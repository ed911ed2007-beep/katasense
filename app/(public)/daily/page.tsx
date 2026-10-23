import Link from "next/link";
import { DailyFeature } from "@/components/knowledge/DailyFeature";
import { knowledgeRepository, selectDaily, taipeiDate } from "@/lib/knowledge";
export const dynamic = "force-dynamic";
export const metadata = { title: "每日練習回顧｜KataSense" };
export default async function DailyPage() {
  const articles = await knowledgeRepository.list(); const now = new Date().getTime();
  return <div className="page"><header className="page-header"><p className="eyebrow">DAILY PRACTICE ARCHIVE</p><h1>每天，給練習一個方向。</h1><p>最近七天的編輯內容輪替，以台北日期選取。這是共用練習入口，並非個人化建議或歷史發布紀錄。</p></header><div className="daily-archive">{Array.from({ length: 7 }, (_, index) => { const date = taipeiDate(new Date(now - index * 86400000)); const article = selectDaily(articles, date); return article ? <DailyFeature key={date} article={article} date={date} /> : null; })}</div><p><Link className="text-link" href="/knowledge">瀏覽所有練習主題 →</Link></p></div>;
}
