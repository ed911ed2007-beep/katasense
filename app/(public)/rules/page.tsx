import { SourceCitation } from "@/components/ui/SourceCitation";
import { Badge } from "@/components/ui/Badge";

export const metadata = { title: "規則與來源" };
export default function RulesPage() { return <div className="page"><header className="page-header"><p className="eyebrow">SOURCE REGISTER</p><h1>規則與來源</h1><p>透明呈現目前知道什麼、還沒確認什麼。</p></header><section className="rule-banner"><Badge tone="warning">2026 基線 · 待查核</Badge><h2>尚未建立官方條款對照</h2><p>目前只保留規格提供的官方文件連結與版本。任何條文摘要在人工覆核前都不會被包裝成已驗證事實。</p></section><SourceCitation /><section className="notice"><h2>非官方聲明</h2><p>KataSense 是訓練回饋工具，不隸屬 WKF，也不提供競賽裁決或官方計分。</p></section></div>; }
