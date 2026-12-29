"use client";

import Link from "next/link";
import { useState } from "react";
import type { KnowledgeArticle } from "@/lib/knowledge";
import { LanguageToggle, useLanguage, type Lang } from "@/lib/language";
import "./home-demo.css";

type CategoryKey = "all" | "kihon" | "kata" | "kumite" | "belt";

const categories: { key: CategoryKey; label: Record<Lang, string> }[] = [
  { key: "all", label: { zh: "全部分類", en: "All categories" } },
  { key: "kihon", label: { zh: "基本技 Kihon", en: "Kihon basics" } },
  { key: "kata", label: { zh: "型 Kata", en: "Kata" } },
  { key: "kumite", label: { zh: "組手 Kumite", en: "Kumite" } },
  { key: "belt", label: { zh: "段級制度 Belt", en: "Belt system" } },
];

const categoryLabel = (key: CategoryKey, lang: Lang) =>
  categories.find(item => item.key === key)?.label[lang] ?? key;

const techniques = [
  {
    name: { zh: "觀空大", en: "Kanku Dai" },
    roman: "Kanku-Dai / かんくうだい",
    category: "kata" as CategoryKey,
    level: { zh: "進階型 · 內容預覽", en: "Advanced kata · Preview" },
    mark: "空",
    description: {
      zh: "以松濤館流代表型為入口，規劃整理動作脈絡、關聯基本技與練習筆記。",
      en: "Start with this signature Shotokan kata, with its movement flow, related basics, and practice notes being organized here.",
    },
    focus: { zh: "觀察開式、轉向與動作銜接。", en: "Watch the opening, the turns, and how movements connect." },
    note: { zh: "完整技術內容待審校，現可瀏覽 Kata 目錄。", en: "Full technical content is pending review; browse the kata catalog for now." },
    href: "/kata",
  },
  {
    name: { zh: "平安初段", en: "Heian Shodan" },
    roman: "Heian Shodan / へいあんしょだん",
    category: "kata" as CategoryKey,
    level: { zh: "基礎型 · 內容預覽", en: "Foundational kata · Preview" },
    mark: "型",
    description: {
      zh: "從基本立姿與移動開始，建立觀察 Kata 與記錄練習的習慣。",
      en: "Begin with basic stances and movement, and build the habit of observing kata and logging your practice.",
    },
    focus: { zh: "留意轉向前、轉向中與完成後。", en: "Notice what happens before, during, and after each turn." },
    note: { zh: "段級要求依道館與組織課綱而異。", en: "Grading requirements vary by dojo and organization." },
    href: "/kata",
  },
  {
    name: { zh: "基本動作與穩定", en: "Kihon Fundamentals & Stability" },
    roman: "Kihon / 基本",
    category: "kihon" as CategoryKey,
    level: { zh: "練習文章 · 已開放", en: "Practice article · Available" },
    mark: "基",
    description: {
      zh: "從熟悉的動作出發，在完成位置短暫停留，留下可供下次比較的觀察。",
      en: "Start from a familiar movement, pause briefly at its finish, and leave observations you can compare next time.",
    },
    focus: { zh: "觀察動作結束後是否出現額外調整。", en: "Watch for extra adjustments after the movement ends." },
    note: { zh: "以描述取代判分，技術修正請與教練討論。", en: "Describe rather than score; discuss technical corrections with your instructor." },
    href: "/knowledge/stable-finish",
  },
];

const navigation: { label: Record<Lang, string>; href: string }[] = [
  { label: { zh: "首頁", en: "Home" }, href: "#hero" },
  { label: { zh: "今日訓練", en: "Today's training" }, href: "#daily" },
  { label: { zh: "技術百科", en: "Technique library" }, href: "#knowledge" },
  { label: { zh: "AI 智慧分析", en: "AI analysis" }, href: "#ai-features" },
  { label: { zh: "最新賽事", en: "Events" }, href: "#events" },
  { label: { zh: "Podcast", en: "Podcast" }, href: "/podcast" },
];

const copy = {
  zh: {
    skip: "跳到主要內容",
    navLabel: "首頁導覽",
    mobileNavLabel: "手機首頁導覽",
    menuLabel: "展開導覽選單",
    login: "會員登入",
    heroTitleA: "傳統武道精神",
    heroTitleB: "融入現代智慧訓練",
    heroDesc: "從理解每一式，到記錄每次練習。結合空手道知識、訓練日誌與教練觀察，打造持續進步的數位訓練平台。",
    exploreDb: "探索技術資料庫",
    exploreAi: "探索 AI 訓練藍圖",
    statArticles: "4 篇",
    statArticlesLabel: "編輯練習文章",
    statLang: "2 Languages",
    statLangLabel: "繁中／英文 · 日韓規劃中",
    statHumanLabel: "人工觀察與教練覆核",
    featuredBadge: "● 版型展示",
    featuredName: "觀空大 Kanku-Dai",
    featuredStyle: "松濤館流 · 代表型",
    featuredLink: "探索 Kata 目錄 →",
    featuredNote: "觀察 → 練習 → 紀錄 → 覆核",
    featuredNoteTag: "以型為核心",
    dailyTitle: "今日訓練與焦點項目",
    dailyDateSuffix: "台北日期每日輪替",
    dailyTag: "今日精選練習",
    dailyFallbackTitle: "探索今天的練習",
    dailyFallbackSummary: "從知識庫選擇一個練習主題。",
    dailyMinutes: (minutes: number) => `${minutes} 分鐘 · 平台練習設計`,
    dailyStart: "開始今日練習 →",
    focusTag: "本次練習焦點",
    focusTitle: "把轉向拆成三個觀察時刻",
    focusDesc: "轉向前、轉向中、完成後。用時間點串起觀察，讓下一次與教練的討論更有脈絡。",
    focusMeta: "動作銜接 · 8 分鐘",
    focusLink: "查看練習 →",
    eventsTag: "賽事與講習",
    eventsCardTitle: "為下一個目標做好準備",
    eventsCardDesc: "賽事倒數版位預覽，活動資料尚未上架。",
    countdownLabel: "倒數尚未設定",
    eventsMeta: "日期與地點待公告",
    eventsLink: "活動預覽 →",
    knowledgeTitle: "結構化空手道技術百科",
    knowledgeDesc: "從基本、型與組手出發，連結技術名稱、觀察要點與每一次的練習紀錄。",
    filtersLabel: "技術分類",
    practiceFocus: "練習觀察",
    contentNote: "內容說明",
    exploreContent: "探索內容 →",
    comingTitle: (label: string) => `${label} · 內容籌備中`,
    comingDesc: "將逐步整理課綱與技術資料，完成審校後開放。",
    comingLink: "先探索現有練習文章 →",
    aiTitle: "以人的理解，連結科技的可能",
    aiDesc: "先累積可信知識與練習紀錄，再逐步探索 AI 助教與動作分析。",
    aiAssistant: "AI 空手道智慧助手",
    aiAssistantTag: "Phase 3 · 規劃中",
    practitioner: "練習者",
    aiQuestion: "如何整理今天的 Kata 練習問題？",
    aiAnswerLabel: "目前可用的練習方式",
    aiAnswer: "記下時間點、看見的動作與想確認的問題，再交由教練覆核。",
    aiAnswerNote: "練習方法示意 · 非 AI 即時回覆",
    aiAssistantLink: "閱讀回饋紀錄方法 →",
    poseTitle: "姿勢與動作分析",
    poseTag: "Phase 4 · 規劃中",
    poseNote: "視覺概念預覽 · 尚未啟用偵測",
    poseDesc: "現有工作台支援示範時間標記與人工觀察，讓每則筆記對應清楚的練習片段。",
    poseLink: "開啟工作台示範 →",
    reviewText: "用十個角度，看見練習細節。",
    reviewLink: "探索十項觀察 →",
    eventsTitle: "最新賽事與升段檢定",
    eventsDesc: "活動版位展示 · 正式資訊待公告",
    comingSoon: "籌備中",
    footerTaglineA: "傳統武道與現代科技的結合。",
    footerTaglineB: "理解每一式，記錄每次進步。",
    footerExplore: "探索知識",
    footerKnowledge: "練習知識庫",
    footerKata: "Kata 目錄",
    footerCriteria: "人工觀察指標",
    footerPodcast: "Podcast：皮皮的空手道",
    footerTraining: "個人訓練",
    footerDashboard: "訓練儀表板",
    footerDemo: "工作台示範",
    footerSources: "內容與來源",
    footerRules: "規則來源與查核狀態",
    footerSourcesNote: "平台練習內容由編輯整理，技術判讀由教練覆核。AI 分析尚未啟用。",
    footerDemoNote: "首頁 Demo · 非 WKF 官方評分工具",
  },
  en: {
    skip: "Skip to main content",
    navLabel: "Homepage navigation",
    mobileNavLabel: "Mobile homepage navigation",
    menuLabel: "Open navigation menu",
    login: "Member login",
    heroTitleA: "The spirit of traditional budo,",
    heroTitleB: "with modern, intelligent training",
    heroDesc: "From understanding every technique to logging every session — karate knowledge, training journals, and instructor observation in one platform for steady progress.",
    exploreDb: "Explore the technique library",
    exploreAi: "Explore the AI training roadmap",
    statArticles: "4 articles",
    statArticlesLabel: "Edited practice articles",
    statLang: "2 Languages",
    statLangLabel: "Traditional Chinese & English · Japanese & Korean planned",
    statHumanLabel: "Human observation & instructor review",
    featuredBadge: "● Layout preview",
    featuredName: "Kanku Dai",
    featuredStyle: "Shotokan · Signature kata",
    featuredLink: "Explore the kata catalog →",
    featuredNote: "Observe → Practice → Record → Review",
    featuredNoteTag: "Kata at the core",
    dailyTitle: "Today's training & focus",
    dailyDateSuffix: "rotates daily (Taipei date)",
    dailyTag: "Today's featured practice",
    dailyFallbackTitle: "Explore today's practice",
    dailyFallbackSummary: "Pick a practice topic from the knowledge base.",
    dailyMinutes: (minutes: number) => `${minutes} min · Platform practice design`,
    dailyStart: "Start today's practice →",
    focusTag: "Session focus",
    focusTitle: "Break each turn into three moments",
    focusDesc: "Before the turn, during it, and after it. Anchor observations to moments so your next discussion with your instructor has context.",
    focusMeta: "Movement transitions · 8 min",
    focusLink: "View the practice →",
    eventsTag: "Events & seminars",
    eventsCardTitle: "Get ready for your next goal",
    eventsCardDesc: "Event countdown preview — listings are not live yet.",
    countdownLabel: "Countdown not set yet",
    eventsMeta: "Date & venue to be announced",
    eventsLink: "Event preview →",
    knowledgeTitle: "A structured karate technique library",
    knowledgeDesc: "From kihon, kata, and kumite, connect technique names and observation points with every practice record.",
    filtersLabel: "Technique categories",
    practiceFocus: "Practice observation",
    contentNote: "About this content",
    exploreContent: "Explore →",
    comingTitle: (label: string) => `${label} · Coming soon`,
    comingDesc: "Syllabus and technique material will be organized gradually and opened after review.",
    comingLink: "Explore current practice articles →",
    aiTitle: "Human understanding, connected with technology",
    aiDesc: "Build trusted knowledge and practice records first, then explore AI assistance and movement analysis step by step.",
    aiAssistant: "AI karate assistant",
    aiAssistantTag: "Phase 3 · Planned",
    practitioner: "Practitioner",
    aiQuestion: "How should I organize today's kata practice questions?",
    aiAnswerLabel: "What you can do now",
    aiAnswer: "Note the moment, the movement you saw, and what you want to confirm — then have your instructor review it.",
    aiAnswerNote: "Practice-method illustration · Not a live AI reply",
    aiAssistantLink: "Read about recording feedback →",
    poseTitle: "Posture & movement analysis",
    poseTag: "Phase 4 · Planned",
    poseNote: "Visual concept preview · Detection not enabled",
    poseDesc: "The current workbench supports demo timestamps and human observation, so every note maps to a clear practice segment.",
    poseLink: "Open the workbench demo →",
    reviewText: "See practice details from ten angles.",
    reviewLink: "Explore the ten observation points →",
    eventsTitle: "Latest events & gradings",
    eventsDesc: "Event section preview · Official details to be announced",
    comingSoon: "Coming soon",
    footerTaglineA: "Traditional budo meets modern technology.",
    footerTaglineB: "Understand every technique. Record every step forward.",
    footerExplore: "Explore knowledge",
    footerKnowledge: "Practice knowledge base",
    footerKata: "Kata catalog",
    footerCriteria: "Human observation criteria",
    footerPodcast: "Podcast: Pipi's Karate",
    footerTraining: "Personal training",
    footerDashboard: "Training dashboard",
    footerDemo: "Workbench demo",
    footerSources: "Content & sources",
    footerRules: "Rule sources & verification status",
    footerSourcesNote: "Practice content is edited by the platform; technical judgment is reviewed by instructors. AI analysis is not enabled yet.",
    footerDemoNote: "Homepage demo · Not an official WKF scoring tool",
  },
} as const;

const eventCards = [
  {
    mark: "段",
    title: { zh: "升段與檢定", en: "Gradings & examinations" },
    text: {
      zh: "彙整各組織與道館的檢定資訊、報名方式及課綱。",
      en: "Grading information, registration details, and syllabi from organizations and dojos.",
    },
  },
  {
    mark: "習",
    title: { zh: "技術講習與交流", en: "Seminars & exchanges" },
    text: {
      zh: "整理 Kata 技術講習、教練交流與訓練活動資訊。",
      en: "Kata seminars, instructor exchanges, and training event information.",
    },
  },
];

export function HomeDemo({ daily, date }: { daily?: KnowledgeArticle; date: string }) {
  const [lang, setLang] = useLanguage();
  const t = copy[lang];
  const [category, setCategory] = useState<CategoryKey>("all");
  const visible = techniques.filter(item => category === "all" || item.category === category);
  return <div className="karate-home">
    <a className="skip-link" href="#main-content">{t.skip}</a>
    <header className="kh-header"><div className="kh-container kh-header-inner">
      <Link className="kh-brand" href="/"><span className="kh-logo">空</span><span>Kata<span className="kh-red">Sense</span><small>DIGITAL TRAINING PLATFORM</small></span></Link>
      <nav className="kh-desktop-nav" aria-label={t.navLabel}>{navigation.map(item => <a key={item.href} href={item.href}>{item.label[lang]}</a>)}</nav>
      <LanguageToggle lang={lang} onChange={setLang} variant="home" />
      <details className="kh-mobile-nav"><summary aria-label={t.menuLabel}>☰</summary><nav aria-label={t.mobileNavLabel}>{navigation.map(item => <a key={item.href} href={item.href}>{item.label[lang]}</a>)}<Link href="/login">{t.login}</Link></nav></details>
    </div></header>
    <main id="main-content">
      <section id="hero" className="kh-hero"><div className="kh-container kh-hero-grid"><div>
        <span className="kh-status">● Karate Digital Training & Knowledge Platform</span>
        <h1>{t.heroTitleA}<br /><em>{t.heroTitleB}</em></h1>
        <p className="kh-hero-desc">{t.heroDesc}</p>
        <div className="kh-actions"><Link className="kh-button" href="/knowledge">{t.exploreDb} <span aria-hidden="true">→</span></Link><a className="kh-button kh-button-dark" href="#ai-features">{t.exploreAi}</a></div>
        <div className="kh-stats"><div><strong>{t.statArticles}</strong><span>{t.statArticlesLabel}</span></div><div><strong>{t.statLang}</strong><span>{t.statLangLabel}</span></div><div><strong>Human First</strong><span>{t.statHumanLabel}</span></div></div>
      </div><aside className="kh-hero-card"><div className="kh-card-top"><span>FEATURED KATA</span><small>{t.featuredBadge}</small></div><div className="kh-kata-art"><span aria-hidden="true">空</span><h2>{t.featuredName}</h2><p>{t.featuredStyle}</p><Link href="/kata">{t.featuredLink}</Link></div><div className="kh-card-note">{t.featuredNote} <span>{t.featuredNoteTag}</span></div></aside></div></section>
      <section id="daily" className="kh-section kh-white"><div className="kh-container"><div className="kh-section-heading"><div><p className="kh-eyebrow">DAILY TRAINING DASHBOARD</p><h2>{t.dailyTitle}</h2></div><p>{date} · {t.dailyDateSuffix}</p></div><div className="kh-grid-three">
        <article className="kh-card"><span className="kh-tag">{t.dailyTag}</span><h3>{daily?.title ?? t.dailyFallbackTitle}</h3><p>{daily?.summary ?? t.dailyFallbackSummary}</p><div className="kh-card-bottom"><span>{t.dailyMinutes(daily?.minutes ?? 5)}</span><Link href={daily ? `/knowledge/${daily.slug}` : "/knowledge"}>{t.dailyStart}</Link></div></article>
        <article className="kh-card"><span className="kh-tag kh-tag-blue">{t.focusTag}</span><h3>{t.focusTitle}</h3><p>{t.focusDesc}</p><div className="kh-card-bottom"><span>{t.focusMeta}</span><Link href="/knowledge/transition-notes">{t.focusLink}</Link></div></article>
        <article className="kh-card kh-countdown"><span className="kh-tag">{t.eventsTag}</span><h3>{t.eventsCardTitle}</h3><p>{t.eventsCardDesc}</p><div className="kh-clock" aria-label={t.countdownLabel}>{["DAYS", "HOURS", "MINS"].map(unit => <div key={unit}><strong>—</strong><small>{unit}</small></div>)}</div><div className="kh-card-bottom"><span>{t.eventsMeta}</span><a href="#events">{t.eventsLink}</a></div></article>
      </div></div></section>
      <section id="knowledge" className="kh-section"><div className="kh-container"><div className="kh-centered"><p className="kh-eyebrow">STRUCTURED KNOWLEDGE BASE</p><h2>{t.knowledgeTitle}</h2><p>{t.knowledgeDesc}</p></div><div className="kh-filters" role="group" aria-label={t.filtersLabel}>{categories.map(item => <button key={item.key} aria-pressed={item.key === category} onClick={() => setCategory(item.key)}>{item.label[lang]}</button>)}</div><div className="kh-grid-three" aria-live="polite">{visible.map(item => <article className="kh-technique" key={item.name.zh}><div className="kh-technique-body"><div className="kh-technique-meta"><span className="kh-tag">{categoryLabel(item.category, lang)}</span><span>{item.level[lang]}</span></div><h3>{item.name[lang]}</h3><small>{item.roman}</small><p>{item.description[lang]}</p><div className="kh-focus"><strong>{t.practiceFocus}</strong><p>{item.focus[lang]}</p></div><div className="kh-note"><strong>{t.contentNote}</strong><p>{item.note[lang]}</p></div></div><div className="kh-card-bottom"><span>{item.mark} / {categoryLabel(item.category, lang)}</span><Link href={item.href}>{t.exploreContent}</Link></div></article>)}</div>{!visible.length && <div className="kh-coming"><h3>{t.comingTitle(categoryLabel(category, lang))}</h3><p>{t.comingDesc}</p><Link href="/knowledge">{t.comingLink}</Link></div>}</div></section>
      <section id="ai-features" className="kh-section kh-ai"><div className="kh-container"><div className="kh-centered"><p className="kh-eyebrow">THE NEXT CHAPTER OF TRAINING</p><h2>{t.aiTitle}</h2><p>{t.aiDesc}</p></div><div className="kh-grid-two"><article className="kh-ai-card"><div className="kh-card-top"><h3>{t.aiAssistant}</h3><span className="kh-tag">{t.aiAssistantTag}</span></div><div className="kh-chat"><span>{t.practitioner}</span><p>{t.aiQuestion}</p></div><div className="kh-chat kh-chat-answer"><span>{t.aiAnswerLabel}</span><p>{t.aiAnswer}</p><small>{t.aiAnswerNote}</small></div><Link className="kh-ai-link" href="/knowledge/useful-feedback">{t.aiAssistantLink}</Link></article><article className="kh-ai-card"><div className="kh-card-top"><h3>{t.poseTitle}</h3><span className="kh-tag">{t.poseTag}</span></div><div className="kh-pose"><span aria-hidden="true">型</span><p>POSE & TECHNIQUE ANALYSIS</p><small>{t.poseNote}</small></div><p>{t.poseDesc}</p><Link className="kh-ai-link" href="/sessions/demo">{t.poseLink}</Link></article></div><div className="kh-review"><span>{t.reviewText}</span><Link href="/criteria">{t.reviewLink}</Link></div></div></section>
      <section id="events" className="kh-section kh-white"><div className="kh-container"><div className="kh-section-heading"><div><p className="kh-eyebrow">EVENTS & CERTIFICATIONS</p><h2>{t.eventsTitle}</h2></div><p>{t.eventsDesc}</p></div><div className="kh-grid-two">{eventCards.map(card => <article className="kh-event" key={card.mark}><span className="kh-event-mark" aria-hidden="true">{card.mark}</span><div><span className="kh-tag">{t.comingSoon}</span><h3>{card.title[lang]}</h3><p>{card.text[lang]}</p></div></article>)}</div></div></section>
    </main>
    <footer className="kh-footer"><div className="kh-container"><div className="kh-footer-grid"><div><Link className="kh-brand" href="/"><span className="kh-logo">空</span><span>KataSense</span></Link><p>{t.footerTaglineA}<br />{t.footerTaglineB}</p></div><div><h3>{t.footerExplore}</h3><Link href="/knowledge">{t.footerKnowledge}</Link><Link href="/kata">{t.footerKata}</Link><Link href="/criteria">{t.footerCriteria}</Link><Link href="/podcast">{t.footerPodcast}</Link></div><div><h3>{t.footerTraining}</h3><Link href="/dashboard">{t.footerDashboard}</Link><Link href="/sessions/demo">{t.footerDemo}</Link><Link href="/login">{t.login}</Link></div><div><h3>{t.footerSources}</h3><Link href="/rules">{t.footerRules}</Link><p>{t.footerSourcesNote}</p></div></div><div className="kh-footer-bottom"><span>© {date.slice(0, 4)} KataSense · Digital Training Platform</span><span>{t.footerDemoNote}</span></div></div></footer>
  </div>;
}
