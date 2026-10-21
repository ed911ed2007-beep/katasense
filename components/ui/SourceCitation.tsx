import { WKF_SOURCE } from "@/lib/content";
import { Badge } from "./Badge";

export function SourceCitation() {
  return (
    <aside className="source-card" aria-label="資料來源">
      <div>
        <p className="eyebrow">資料來源</p>
        <h3>{WKF_SOURCE.title}</h3>
        <p>{WKF_SOURCE.organization} · {WKF_SOURCE.version}</p>
      </div>
      <Badge tone="warning">{WKF_SOURCE.status}</Badge>
      <a href={WKF_SOURCE.url} target="_blank" rel="noreferrer">開啟官方文件<span className="sr-only">（另開新視窗）</span></a>
    </aside>
  );
}
