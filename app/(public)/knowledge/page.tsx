import { KnowledgeExplorer } from "@/components/knowledge/KnowledgeExplorer";
import { knowledgeRepository } from "@/lib/knowledge";
export const metadata = { title: "知識庫｜KataSense" };
export default async function KnowledgePage() {
  return <div className="page"><header className="page-header"><p className="eyebrow">THE PRACTICE LIBRARY</p><h1>把理解，帶進每次練習。</h1><p>從一個觀察、一段紀錄開始，建立自己的 Kata 練習脈絡。</p></header><div className="notice">本區為 KataSense 平台編寫的練習設計，未經官方或研究驗證。技術調整請由教練指導；規則來源另列於規則頁。</div><KnowledgeExplorer articles={await knowledgeRepository.list()} /></div>;
}
