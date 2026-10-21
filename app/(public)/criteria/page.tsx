import { CriterionCard } from "@/components/criteria/CriterionCard";
import { SourceCitation } from "@/components/ui/SourceCitation";
import { CRITERIA } from "@/lib/content";

export const metadata = { title: "十項觀察指標" };
export default function CriteriaPage() { return <div className="page"><header className="page-header"><p className="eyebrow">OBSERVATION CRITERIA</p><h1>十項人工觀察指標</h1><p>這些標籤協助整理訓練對話，不是 WKF 官方自動計分或加權總分。</p></header><div className="criteria-grid">{CRITERIA.map((item, index) => <CriterionCard key={item.slug} criterion={item} index={index}/>)}</div><SourceCitation /></div>; }
