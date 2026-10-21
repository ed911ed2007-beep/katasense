"use client";

import { useState } from "react";
import { OBSERVATIONS, formatTime } from "@/lib/content";
import { Badge } from "@/components/ui/Badge";

export function TimelineWorkbench() {
  const [selectedId, setSelectedId] = useState<(typeof OBSERVATIONS)[number]["id"]>(OBSERVATIONS[0].id);
  const selected = OBSERVATIONS.find((item) => item.id === selectedId) ?? OBSERVATIONS[0];
  return <div className="workbench-grid">
    <section>
      <div className="video-placeholder" role="img" aria-label="影片尚未連接的示範播放區">
        <span className="play" aria-hidden="true">▶</span><strong>私人影片尚未啟用</strong><p>Iteration 1 僅展示介面，不會讀取或上傳影像。</p>
      </div>
      <div className="timeline" aria-label="示範註記時間軸">
        <div className="timeline-labels"><span>00:00</span><span>02:05</span></div>
        <div className="timeline-track">
          {OBSERVATIONS.map((item) => <button key={item.id} style={{ left: `${(item.atMs / 125000) * 100}%` }} aria-label={`${formatTime(item.atMs)} ${item.criterion}`} aria-pressed={item.id === selected.id} onClick={() => setSelectedId(item.id)} />)}
        </div>
      </div>
    </section>
    <aside className="observation-panel">
      <div className="panel-heading"><div><p className="eyebrow">目前註記</p><h2>{formatTime(selected.atMs)}</h2></div><Badge tone="demo">示範資料</Badge></div>
      <p className="criterion-chip">{selected.criterion}</p><p>{selected.note}</p>
      <hr />
      <h3>註記清單</h3>
      <div className="observation-list">{OBSERVATIONS.map((item) => <button className={item.id === selected.id ? "active" : ""} key={item.id} onClick={() => setSelectedId(item.id)}><strong>{formatTime(item.atMs)}</strong><span>{item.criterion}</span></button>)}</div>
      <button className="button" disabled>儲存草稿（下一版本）</button>
    </aside>
  </div>;
}
