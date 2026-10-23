import Link from "next/link";
import type { KnowledgeArticle } from "@/lib/knowledge";
export function DailyFeature({ article, date }: { article: KnowledgeArticle; date: string }) {
  return <section className="daily-feature" aria-labelledby="daily-title"><div><p className="eyebrow">DAILY PRACTICE · <time dateTime={date}>{date}</time> · 台北時間</p><span className="badge badge--info">平台練習設計</span><h2 id="daily-title">{article.title}</h2><p>{article.summary}</p><Link className="button" href={`/knowledge/${article.slug}`}>開始今日練習 →</Link></div><aside><span className="daily-number">{String(article.minutes).padStart(2, "0")}</span><p>分鐘，專注一件事</p><p>每日由本機內容庫輪替選取。<br />不是個人化處方或 AI 分析。</p></aside></section>;
}
