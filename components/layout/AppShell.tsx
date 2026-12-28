"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

const nav = [
  ["首頁", "/"], ["知識庫", "/knowledge"], ["觀察指標", "/criteria"], ["規則來源", "/rules"], ["Kata", "/kata"], ["Podcast", "/podcast"], ["儀表板", "/dashboard"], ["登入", "/login"]
] as const;

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (pathname === "/") return <>{children}</>;
  return <>
    <a className="skip-link" href="#main-content">跳到主要內容</a>
    <header className="site-header"><div className="header-inner">
      <Link className="brand" href="/"><span className="brand-mark" aria-hidden="true">型</span><span>KataSense<small>以證據練習每一式</small></span></Link>
      <nav aria-label="主要導覽">{nav.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}</nav>
      <Link className="button button--ghost" href="/sessions/demo">檢視示範</Link>
    </div></header>
    <main id="main-content">{children}</main>
    <footer><div className="footer-inner"><strong>KataSense</strong><p>訓練回饋平台原型；非 WKF 官方競賽評分或裁決工具。</p></div></footer>
  </>;
}
