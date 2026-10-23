import Link from "next/link";
import { KATA_DEMOS } from "@/lib/content";
import { Badge } from "@/components/ui/Badge";
export const metadata = { title: "Kata 目錄" };
export default function KataPage() { return <div className="page"><header className="page-header"><p className="eyebrow">KATA CATALOGUE</p><h1>Kata 目錄</h1><p>官方清單尚未完成來源稽核，因此此頁只展示資料結構。</p></header><div className="table-card"><div className="table-row table-head"><span>編號</span><span>名稱</span><span>狀態</span></div>{KATA_DEMOS.map((item) => <div className="table-row" key={item.id}><span>{item.number}</span><strong><Link className="text-link" href={`/kata/${item.id}`}>{item.name} →</Link></strong><Badge tone="demo">{item.status}</Badge></div>)}</div></div>; }
