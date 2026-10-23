"use client";
import { useState } from "react";
import { filterKnowledge, type KnowledgeArticle } from "@/lib/knowledge";
import { KnowledgeCard } from "./KnowledgeCard";
export function KnowledgeExplorer({ articles }: { articles: KnowledgeArticle[] }) {
  const [query, setQuery] = useState(""); const [category, setCategory] = useState("全部");
  const categories = ["全部", ...new Set(articles.map(article => article.category))];
  const results = filterKnowledge(articles, query, category);
  return <><div className="knowledge-filters"><label>搜尋知識<input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="搜尋主題或練習方法" /></label><label>主題分類<select value={category} onChange={event => setCategory(event.target.value)}>{categories.map(value => <option key={value}>{value}</option>)}</select></label><button className="button button--secondary" onClick={() => { setQuery(""); setCategory("全部"); }}>清除篩選</button></div><p role="status">找到 {results.length} 篇知識</p>{results.length ? <div className="knowledge-grid">{results.map(article => <KnowledgeCard key={article.slug} article={article} />)}</div> : <section className="empty-state"><h2>沒有符合的知識</h2><p>換個關鍵字，或清除篩選看看其他練習主題。</p></section>}</>;
}
