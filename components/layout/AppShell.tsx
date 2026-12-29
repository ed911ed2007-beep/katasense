"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { LanguageToggle, useLanguage, type Lang } from "@/lib/language";

const nav: { label: Record<Lang, string>; href: string }[] = [
  { label: { zh: "首頁", en: "Home" }, href: "/" },
  { label: { zh: "知識庫", en: "Knowledge" }, href: "/knowledge" },
  { label: { zh: "觀察指標", en: "Criteria" }, href: "/criteria" },
  { label: { zh: "規則來源", en: "Rule sources" }, href: "/rules" },
  { label: { zh: "Kata", en: "Kata" }, href: "/kata" },
  { label: { zh: "Podcast", en: "Podcast" }, href: "/podcast" },
  { label: { zh: "儀表板", en: "Dashboard" }, href: "/dashboard" },
  { label: { zh: "登入", en: "Login" }, href: "/login" },
];

const copy = {
  zh: {
    skip: "跳到主要內容",
    tagline: "以證據練習每一式",
    navLabel: "主要導覽",
    demo: "檢視示範",
    footer: "訓練回饋平台原型；非 WKF 官方競賽評分或裁決工具。",
  },
  en: {
    skip: "Skip to main content",
    tagline: "Practice every technique with evidence",
    navLabel: "Main navigation",
    demo: "View demo",
    footer: "Training feedback platform prototype; not an official WKF competition scoring or judging tool.",
  },
} as const;

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [lang, setLang] = useLanguage();
  const t = copy[lang];
  if (pathname === "/") return <>{children}</>;
  return <>
    <a className="skip-link" href="#main-content">{t.skip}</a>
    <header className="site-header"><div className="header-inner">
      <Link className="brand" href="/"><span className="brand-mark" aria-hidden="true">型</span><span>KataSense<small>{t.tagline}</small></span></Link>
      <nav aria-label={t.navLabel}>{nav.map(item => <Link key={item.href} href={item.href}>{item.label[lang]}</Link>)}</nav>
      <LanguageToggle lang={lang} onChange={setLang} variant="shell" />
      <Link className="button button--ghost" href="/sessions/demo">{t.demo}</Link>
    </div></header>
    <main id="main-content">{children}</main>
    <footer><div className="footer-inner"><strong>KataSense</strong><p>{t.footer}</p></div></footer>
  </>;
}
