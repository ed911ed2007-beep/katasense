import { notFound } from "next/navigation";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { TimelineWorkbench } from "@/components/video/TimelineWorkbench";
export default async function SessionPage({ params }: { params: Promise<{ id: string }> }) { const { id } = await params; if (id !== "demo") notFound(); return <div className="page page--wide"><header className="session-header"><div><Link className="back-link" href="/dashboard">← 返回儀表板</Link><h1>影片回顧工作台</h1><p>選手示範 · 2026-10-19 · Kata 待覆核</p></div><Badge tone="demo">示範資料</Badge></header><div className="safety-strip"><strong>人工觀察模式</strong><span>不提供 WKF 正式分數、AI 信心值或姿態判定。</span></div><TimelineWorkbench /></div>; }
