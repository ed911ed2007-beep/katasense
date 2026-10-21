import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { CRITERIA } from "@/lib/content";

export default function HomePage() {
  return <>
    <section className="hero"><div className="hero-copy"><Badge tone="info">Iteration 1 · 本機展示</Badge><p className="eyebrow">KATA TRAINING, WITH CONTEXT</p><h1>每一次練習，<br/><em>都留下能理解的線索。</em></h1><p className="lead">把影片時間點、教練觀察與規則來源放在同一個工作空間。沒有虛構 AI 分數，只有可追溯的人工回饋。</p><div className="actions"><Link className="button" href="/criteria">探索十項觀察</Link><Link className="button button--secondary" href="/sessions/demo">開啟工作台示範</Link></div></div><div className="hero-art" aria-hidden="true"><div className="enso"><span>型</span></div><p>DISCIPLINE · EVIDENCE · PROGRESS</p></div></section>
    <section className="section"><div className="section-heading"><div><p className="eyebrow">TRAIN WITH CLARITY</p><h2>觀察，不冒充裁決</h2></div><p>十項類別只用於整理教練人工註記，來源仍待內容審核員逐條核對。</p></div><div className="feature-grid"><article><span>01</span><h3>可追溯來源</h3><p>版本、URL 與核對狀態直接呈現。</p></article><article><span>02</span><h3>私人優先</h3><p>真實影片功能尚未啟用；資料層權限先於上傳。</p></article><article><span>03</span><h3>教練語境</h3><p>以時間戳記連結人工觀察，不產生未驗證評分。</p></article></div></section>
    <section className="dark-section"><div><p className="eyebrow">TEN LENSES</p><h2>十個觀察角度，一個共同目標</h2></div><div className="criterion-pills">{CRITERIA.map((item) => <Link key={item.slug} href={`/criteria/${item.slug}`}>{item.nameZh}<small>{item.nameEn}</small></Link>)}</div></section>
  </>;
}
