import Link from "next/link";
import { EVIDENCE_LABELS, type KnowledgeArticle } from "@/lib/knowledge";
export function KnowledgeCard({ article }: { article: KnowledgeArticle }) {
  return <article className="knowledge-card"><div className="knowledge-meta"><span>{article.category}</span><span>{article.minutes} 分鐘練習</span></div><h3><Link href={`/knowledge/${article.slug}`}>{article.title}</Link></h3><p>{article.summary}</p><div className="card-bottom"><span className="badge badge--info">{EVIDENCE_LABELS[article.evidenceStatus]}</span><Link href={`/knowledge/${article.slug}`} aria-label={`閱讀：${article.title}`}>閱讀指南 →</Link></div></article>;
}
