import Link from "next/link";
import type { Criterion } from "@/lib/content";

export function CriterionCard({ criterion, index }: { criterion: Criterion; index: number }) {
  return <Link className="criterion-card" href={`/criteria/${criterion.slug}`}>
    <span className="criterion-number">{String(index + 1).padStart(2, "0")}</span>
    <div><h3>{criterion.nameZh}</h3><p className="english">{criterion.nameEn}</p><p>{criterion.summary}</p></div>
    <span className="card-arrow" aria-hidden="true">→</span>
  </Link>;
}
