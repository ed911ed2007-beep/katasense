export const WKF_SOURCE = {
  organization: "World Karate Federation",
  title: "WKF Kata Competition Rules",
  version: "2026 MASTER COPY V2",
  url: "https://www.wkf.net/files/pdf/documents/WKF%20Kata%20Competition%20Rules%202026%20MASTER%20COPY_V2.pdf",
  status: "待逐條查核",
} as const;

export type Criterion = {
  slug: string;
  nameZh: string;
  nameEn: string;
  summary: string;
};

export const CRITERIA: Criterion[] = [
  { slug: "footwork", nameZh: "步法", nameEn: "Stances", summary: "人工觀察站姿、移動路徑與落點是否穩定。" },
  { slug: "techniques", nameZh: "技術", nameEn: "Techniques", summary: "人工記錄動作形態與技術呈現，供訓練回顧。" },
  { slug: "transitions", nameZh: "動作轉換", nameEn: "Transitional movements", summary: "觀察動作銜接與身體控制，不作自動評分。" },
  { slug: "timing", nameZh: "時機", nameEn: "Timing", summary: "標記事件發生時間，協助比較節奏與動作順序。" },
  { slug: "breathing", nameZh: "呼吸", nameEn: "Correct breathing", summary: "僅供教練人工註記，不宣稱感測器可客觀判定。" },
  { slug: "kime", nameZh: "KIME", nameEn: "Kime", summary: "保留專業術語並交由合格教練提供情境化回饋。" },
  { slug: "kihon", nameZh: "KIHON", nameEn: "Conformance", summary: "以來源待查核的觀察標籤整理人工筆記。" },
  { slug: "strength", nameZh: "力量", nameEn: "Strength", summary: "不從影片推估力量數值，只記錄教練可見觀察。" },
  { slug: "speed", nameZh: "速度", nameEn: "Speed", summary: "描述片段的相對節奏，不顯示未驗證量測。" },
  { slug: "balance", nameZh: "平衡", nameEn: "Balance", summary: "人工觀察重心穩定與動作完成後的控制。" },
];

export const KATA_DEMOS = [
  { id: "kata-demo-1", name: "Kata 名稱待來源覆核", number: "—", status: "示範資料／待查核" },
  { id: "kata-demo-2", name: "第二筆目錄展示", number: "—", status: "示範資料／非官方清單" },
] as const;

export const OBSERVATIONS = [
  { id: "obs-1", atMs: 15000, criterion: "步法", note: "落點後先穩定重心，再銜接下一個動作。" },
  { id: "obs-2", atMs: 34000, criterion: "動作轉換", note: "轉向前的預備動作可再收斂。" },
  { id: "obs-3", atMs: 61000, criterion: "平衡", note: "動作完成後維持軀幹穩定。" },
] as const;

export function formatTime(atMs: number) {
  const totalSeconds = Math.floor(atMs / 1000);
  return `${String(Math.floor(totalSeconds / 60)).padStart(2, "0")}:${String(totalSeconds % 60).padStart(2, "0")}`;
}
