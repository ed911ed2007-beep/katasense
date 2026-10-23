export type EvidenceStatus = "OFFICIAL_VERIFIED" | "RESEARCH_VERIFIED" | "DESIGN_INFERENCE" | "UNVALIDATED";
export const EVIDENCE_LABELS: Record<EvidenceStatus, string> = {
  OFFICIAL_VERIFIED: "官方來源已查核", RESEARCH_VERIFIED: "研究來源已查核",
  DESIGN_INFERENCE: "平台練習設計", UNVALIDATED: "待查核",
};
export type KnowledgeArticle = {
  slug: string; title: string; category: string; summary: string; minutes: number;
  criterionSlugs: string[]; steps: string[]; limitations: string; evidenceStatus: EvidenceStatus;
  source: { title: string; version: string; article: string | null; checkedAt: string | null; officialSource: string | null };
};
export interface KnowledgeRepository {
  list(): Promise<KnowledgeArticle[]>;
  find(slug: string): Promise<KnowledgeArticle | undefined>;
}
const articles: KnowledgeArticle[] = [
  { slug: "stable-finish", title: "在動作結束時，留意身體的穩定", category: "身體控制", summary: "先觀察結束位置，再回看動作過程；用文字留下下一次能比較的線索。", minutes: 5, criterionSlugs: ["balance", "footwork"], steps: ["選擇一個熟悉的動作，以舒適速度完成。", "動作結束後短暫停留，觀察身體是否有額外調整。", "記下出現調整的時間點，交由教練確認原因。"], limitations: "本練習不測量重心或平衡能力。請依自身狀況練習，技術修正由教練指導。" },
  { slug: "transition-notes", title: "把轉向拆成三個觀察時刻", category: "動作銜接", summary: "從轉向前、轉向中到完成後，整理一段有脈絡的人工註記。", minutes: 8, criterionSlugs: ["transitions", "balance"], steps: ["選取一段轉向動作，先完整回看一次。", "分別記下開始、轉向與完成的時間點。", "每個時間點只描述可見動作，帶著問題與教練討論。"], limitations: "時間標記只用於整理觀察，並非官方動作時序或合格判準。" },
  { slug: "rhythm-journal", title: "用練習日誌記錄節奏", category: "練習方法", summary: "先用自己的語言描述快慢與停頓，再比較不同練習日的人工紀錄。", minutes: 6, criterionSlugs: ["timing", "speed"], steps: ["選定一小段固定的 Kata 片段。", "記錄自己感受到的節奏與需要留意的停頓。", "下一次練習時回看筆記，請教練補充觀察。"], limitations: "不推算速度數值，也不以練習節奏判定 WKF 分數。" },
  { slug: "useful-feedback", title: "寫下一則可以再練習的回饋", category: "練習方法", summary: "以時間、觀察與問題取代籠統評語，讓下一次練習有清楚的起點。", minutes: 4, criterionSlugs: ["techniques", "kihon"], steps: ["先寫下片段的時間點與觀察面向。", "用一句話描述看見的動作，避免猜測力量或呼吸。", "把需要確認的部分改寫成問題，等待教練覆核。"], limitations: "這是紀錄方法示範，不代表已完成教練審核，也不是自動訓練建議。" },
].map(article => ({ ...article, evidenceStatus: "DESIGN_INFERENCE", source: { title: "KataSense 編輯練習內容", version: "v2 · 2026-10-24", article: null, checkedAt: null, officialSource: null } }));
export class MockKnowledgeRepository implements KnowledgeRepository {
  async list() { return structuredClone(articles); }
  async find(slug: string) { return (await this.list()).find(article => article.slug === slug); }
}
export const knowledgeRepository: KnowledgeRepository = new MockKnowledgeRepository();
export function filterKnowledge(items: KnowledgeArticle[], query: string, category: string) {
  const term = query.trim().toLocaleLowerCase();
  return items.filter(item => (category === "全部" || item.category === category) && `${item.title} ${item.summary} ${item.category}`.toLocaleLowerCase().includes(term));
}
export function taipeiDate(date: Date) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Taipei", year: "numeric", month: "2-digit", day: "2-digit" }).format(date);
}
export function selectDaily(items: KnowledgeArticle[], date: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(Date.parse(date))) throw new Error("Invalid daily date");
  if (!items.length) return undefined;
  const day = Math.floor(Date.parse(`${date}T00:00:00Z`) / 86400000);
  return items[((day % items.length) + items.length) % items.length];
}
