import { notFound } from "next/navigation";
import Link from "next/link";
import { CRITERIA } from "@/lib/content";
import { Badge } from "@/components/ui/Badge";
import { SourceCitation } from "@/components/ui/SourceCitation";

export function generateStaticParams() { return CRITERIA.map(({ slug }) => ({ slug })); }
export default async function CriterionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const criterion = CRITERIA.find((item) => item.slug === slug); if (!criterion) notFound();
  return <div className="page narrow"><Link className="back-link" href="/criteria">← 返回十項指標</Link><header className="detail-header"><span className="detail-kanji" aria-hidden="true">型</span><div><Badge tone="warning">來源待逐條查核</Badge><p className="eyebrow">{criterion.nameEn}</p><h1>{criterion.nameZh}</h1><p className="lead">{criterion.summary}</p></div></header><section className="notice"><h2>訓練使用界線</h2><p>本頁只描述人工觀察用途，不代表 WKF 正式分項分數、裁判判決或經驗證的 AI 量測。正式規則內容仍須由內容審核員對照官方文件。</p></section><SourceCitation /></div>;
}
