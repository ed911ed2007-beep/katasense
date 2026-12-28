"use client";

import Link from "next/link";
import { useState } from "react";
import type { KnowledgeArticle } from "@/lib/knowledge";
import "./home-demo.css";

const categories = ["全部分類", "基本技 Kihon", "型 Kata", "組手 Kumite", "段級制度 Belt"];
const techniques = [
  { name: "觀空大", roman: "Kanku-Dai / かんくうだい", category: "型 Kata", level: "進階型 · 內容預覽", mark: "空", description: "以松濤館流代表型為入口，規劃整理動作脈絡、關聯基本技與練習筆記。", focus: "觀察開式、轉向與動作銜接。", note: "完整技術內容待審校，現可瀏覽 Kata 目錄。", href: "/kata" },
  { name: "平安初段", roman: "Heian Shodan / へいあんしょだん", category: "型 Kata", level: "基礎型 · 內容預覽", mark: "型", description: "從基本立姿與移動開始，建立觀察 Kata 與記錄練習的習慣。", focus: "留意轉向前、轉向中與完成後。", note: "段級要求依道館與組織課綱而異。", href: "/kata" },
  { name: "基本動作與穩定", roman: "Kihon / 基本", category: "基本技 Kihon", level: "練習文章 · 已開放", mark: "基", description: "從熟悉的動作出發，在完成位置短暫停留，留下可供下次比較的觀察。", focus: "觀察動作結束後是否出現額外調整。", note: "以描述取代判分，技術修正請與教練討論。", href: "/knowledge/stable-finish" },
];
const navigation = [["首頁", "#hero"], ["今日訓練", "#daily"], ["技術百科", "#knowledge"], ["AI 智慧分析", "#ai-features"], ["最新賽事", "#events"], ["Podcast", "/podcast"]];
export function HomeDemo({ daily, date }: { daily?: KnowledgeArticle; date: string }) {
  const [category, setCategory] = useState(categories[0]);
  const visible = techniques.filter(item => category === categories[0] || item.category === category);
  return <div className="karate-home">
    <a className="skip-link" href="#main-content">跳到主要內容</a>
    <header className="kh-header"><div className="kh-container kh-header-inner">
      <Link className="kh-brand" href="/"><span className="kh-logo">空</span><span>Kata<span className="kh-red">Sense</span><small>DIGITAL TRAINING PLATFORM</small></span></Link>
      <nav className="kh-desktop-nav" aria-label="首頁導覽">{navigation.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</nav>
      <span className="kh-language" aria-label="目前語言：繁體中文，其他語言規劃中">繁中 <span>EN · JA · KO</span></span>
      <details className="kh-mobile-nav"><summary aria-label="展開導覽選單">☰</summary><nav aria-label="手機首頁導覽">{navigation.map(([label, href]) => <a key={href} href={href}>{label}</a>)}<Link href="/login">會員登入</Link></nav></details>
    </div></header>
    <main id="main-content">
      <section id="hero" className="kh-hero"><div className="kh-container kh-hero-grid"><div>
        <span className="kh-status">● Karate Digital Training & Knowledge Platform</span>
        <h1>傳統武道精神<br /><em>融入現代智慧訓練</em></h1>
        <p className="kh-hero-desc">從理解每一式，到記錄每次練習。結合空手道知識、訓練日誌與教練觀察，打造持續進步的數位訓練平台。</p>
        <div className="kh-actions"><Link className="kh-button" href="/knowledge">探索技術資料庫 <span aria-hidden="true">→</span></Link><a className="kh-button kh-button-dark" href="#ai-features">探索 AI 訓練藍圖</a></div>
        <div className="kh-stats"><div><strong>4 篇</strong><span>編輯練習文章</span></div><div><strong>4 Languages</strong><span>繁中展示 · 英日韓規劃中</span></div><div><strong>Human First</strong><span>人工觀察與教練覆核</span></div></div>
      </div><aside className="kh-hero-card"><div className="kh-card-top"><span>FEATURED KATA</span><small>● 版型展示</small></div><div className="kh-kata-art"><span aria-hidden="true">空</span><h2>觀空大 Kanku-Dai</h2><p>松濤館流 · 代表型</p><Link href="/kata">探索 Kata 目錄 →</Link></div><div className="kh-card-note">觀察 → 練習 → 紀錄 → 覆核 <span>以型為核心</span></div></aside></div></section>
      <section id="daily" className="kh-section kh-white"><div className="kh-container"><div className="kh-section-heading"><div><p className="kh-eyebrow">DAILY TRAINING DASHBOARD</p><h2>今日訓練與焦點項目</h2></div><p>{date} · 台北日期每日輪替</p></div><div className="kh-grid-three">
        <article className="kh-card"><span className="kh-tag">今日精選練習</span><h3>{daily?.title ?? "探索今天的練習"}</h3><p>{daily?.summary ?? "從知識庫選擇一個練習主題。"}</p><div className="kh-card-bottom"><span>{daily?.minutes ?? 5} 分鐘 · 平台練習設計</span><Link href={daily ? `/knowledge/${daily.slug}` : "/knowledge"}>開始今日練習 →</Link></div></article>
        <article className="kh-card"><span className="kh-tag kh-tag-blue">本次練習焦點</span><h3>把轉向拆成三個觀察時刻</h3><p>轉向前、轉向中、完成後。用時間點串起觀察，讓下一次與教練的討論更有脈絡。</p><div className="kh-card-bottom"><span>動作銜接 · 8 分鐘</span><Link href="/knowledge/transition-notes">查看練習 →</Link></div></article>
        <article className="kh-card kh-countdown"><span className="kh-tag">賽事與講習</span><h3>為下一個目標做好準備</h3><p>賽事倒數版位預覽，活動資料尚未上架。</p><div className="kh-clock" aria-label="倒數尚未設定">{["DAYS", "HOURS", "MINS"].map(unit => <div key={unit}><strong>—</strong><small>{unit}</small></div>)}</div><div className="kh-card-bottom"><span>日期與地點待公告</span><a href="#events">活動預覽 →</a></div></article>
      </div></div></section>
      <section id="knowledge" className="kh-section"><div className="kh-container"><div className="kh-centered"><p className="kh-eyebrow">STRUCTURED KNOWLEDGE BASE</p><h2>結構化空手道技術百科</h2><p>從基本、型與組手出發，連結技術名稱、觀察要點與每一次的練習紀錄。</p></div><div className="kh-filters" role="group" aria-label="技術分類">{categories.map(item => <button key={item} aria-pressed={item === category} onClick={() => setCategory(item)}>{item}</button>)}</div><div className="kh-grid-three" aria-live="polite">{visible.map(item => <article className="kh-technique" key={item.name}><div className="kh-technique-body"><div className="kh-technique-meta"><span className="kh-tag">{item.category}</span><span>{item.level}</span></div><h3>{item.name}</h3><small>{item.roman}</small><p>{item.description}</p><div className="kh-focus"><strong>練習觀察</strong><p>{item.focus}</p></div><div className="kh-note"><strong>內容說明</strong><p>{item.note}</p></div></div><div className="kh-card-bottom"><span>{item.mark} / {item.category}</span><Link href={item.href}>探索內容 →</Link></div></article>)}</div>{!visible.length && <div className="kh-coming"><h3>{category} · 內容籌備中</h3><p>將逐步整理課綱與技術資料，完成審校後開放。</p><Link href="/knowledge">先探索現有練習文章 →</Link></div>}</div></section>
      <section id="ai-features" className="kh-section kh-ai"><div className="kh-container"><div className="kh-centered"><p className="kh-eyebrow">THE NEXT CHAPTER OF TRAINING</p><h2>以人的理解，連結科技的可能</h2><p>先累積可信知識與練習紀錄，再逐步探索 AI 助教與動作分析。</p></div><div className="kh-grid-two"><article className="kh-ai-card"><div className="kh-card-top"><h3>AI 空手道智慧助手</h3><span className="kh-tag">Phase 3 · 規劃中</span></div><div className="kh-chat"><span>練習者</span><p>如何整理今天的 Kata 練習問題？</p></div><div className="kh-chat kh-chat-answer"><span>目前可用的練習方式</span><p>記下時間點、看見的動作與想確認的問題，再交由教練覆核。</p><small>練習方法示意 · 非 AI 即時回覆</small></div><Link className="kh-ai-link" href="/knowledge/useful-feedback">閱讀回饋紀錄方法 →</Link></article><article className="kh-ai-card"><div className="kh-card-top"><h3>姿勢與動作分析</h3><span className="kh-tag">Phase 4 · 規劃中</span></div><div className="kh-pose"><span aria-hidden="true">型</span><p>POSE & TECHNIQUE ANALYSIS</p><small>視覺概念預覽 · 尚未啟用偵測</small></div><p>現有工作台支援示範時間標記與人工觀察，讓每則筆記對應清楚的練習片段。</p><Link className="kh-ai-link" href="/sessions/demo">開啟工作台示範 →</Link></article></div><div className="kh-review"><span>用十個角度，看見練習細節。</span><Link href="/criteria">探索十項觀察 →</Link></div></div></section>
      <section id="events" className="kh-section kh-white"><div className="kh-container"><div className="kh-section-heading"><div><p className="kh-eyebrow">EVENTS & CERTIFICATIONS</p><h2>最新賽事與升段檢定</h2></div><p>活動版位展示 · 正式資訊待公告</p></div><div className="kh-grid-two">{[["段", "升段與檢定", "彙整各組織與道館的檢定資訊、報名方式及課綱。"], ["習", "技術講習與交流", "整理 Kata 技術講習、教練交流與訓練活動資訊。"]].map(([mark, title, text]) => <article className="kh-event" key={title}><span className="kh-event-mark" aria-hidden="true">{mark}</span><div><span className="kh-tag">籌備中</span><h3>{title}</h3><p>{text}</p></div></article>)}</div></div></section>
    </main>
    <footer className="kh-footer"><div className="kh-container"><div className="kh-footer-grid"><div><Link className="kh-brand" href="/"><span className="kh-logo">空</span><span>KataSense</span></Link><p>傳統武道與現代科技的結合。<br />理解每一式，記錄每次進步。</p></div><div><h3>探索知識</h3><Link href="/knowledge">練習知識庫</Link><Link href="/kata">Kata 目錄</Link><Link href="/criteria">人工觀察指標</Link><Link href="/podcast">Podcast：皮皮的空手道</Link></div><div><h3>個人訓練</h3><Link href="/dashboard">訓練儀表板</Link><Link href="/sessions/demo">工作台示範</Link><Link href="/login">會員登入</Link></div><div><h3>內容與來源</h3><Link href="/rules">規則來源與查核狀態</Link><p>平台練習內容由編輯整理，技術判讀由教練覆核。AI 分析尚未啟用。</p></div></div><div className="kh-footer-bottom"><span>© {date.slice(0, 4)} KataSense · Digital Training Platform</span><span>首頁 Demo · 非 WKF 官方評分工具</span></div></div></footer>
  </div>;
}
