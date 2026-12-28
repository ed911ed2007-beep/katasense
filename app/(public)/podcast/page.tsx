import type { Metadata } from "next";
import { Badge } from "@/components/ui/Badge";

const FEED_URL =
  "https://muse.ai/podcasts/feed/1521608337704908/e6294265-ae54-45e9-8596-2034feace1ef";

export const metadata: Metadata = {
  title: "Podcast：皮皮的空手道",
  description:
    "皮皮和小安聊空手道：四大流派、型與組手，以及現代比賽。每週五早上更新一集，給有基礎的聽眾。",
  alternates: {
    types: {
      "application/rss+xml": [{ url: FEED_URL, title: "皮皮的空手道" }],
    },
  },
};

const EPISODES = [
  {
    title: "觀空大：天空、地面與空中",
    description:
      "深掘觀空大的歷史、與平安型的母體關係，以及望天開場、倒地起身和跳躍的分解讀法。",
    meta: "2026-12-25 · 空手道 · 10 分 37 秒",
    label: "收聽第四集",
    href: "https://muse.ai/podcasts/media/1521608337704908/e6294265-ae54-45e9-8596-2034feace1ef/ep-02914a81-8d16-42d4-97b2-78827c8f0259.mp3",
  },
  {
    title: "拔塞大：真的在攻城嗎",
    description:
      "深掘拔塞大的名稱爭議、版本傳承與反覆換邊的分解讀法，並以拔塞小作對照。",
    meta: "2026-12-18 · 空手道 · 10 分 18 秒",
    label: "收聽第三集",
    href: "https://muse.ai/podcasts/media/1521608337704908/e6294265-ae54-45e9-8596-2034feace1ef/ep-416d3859-18da-4034-8e2d-b84f58406a96.mp3",
  },
  {
    title: "四大流派的型，為什麼長得不一樣",
    description:
      "松濤流、剛柔流、糸東流、和道流的文化差異，如何讓同名的型長成不同的樣子；上地流只作沖繩對照。",
    meta: "2026-12-12 · 空手道 · 11 分 51 秒",
    label: "收聽第二集",
    href: "https://muse.ai/podcasts/media/1521608337704908/e6294265-ae54-45e9-8596-2034feace1ef/ep-28c84920-e4e9-485c-ba46-21ca350245bf.mp3",
  },
  {
    title: "空手道：空著的手，背後是什麼",
    description:
      "第一集先講空手道的沖繩起源、基本功、型與組手，以及它如何成為現代運動。",
    meta: "2026-12-11 · 空手道 · 3 分 39 秒",
    label: "收聽第一集",
    href: "https://muse.ai/podcasts/media/1521608337704908/e6294265-ae54-45e9-8596-2034feace1ef/ep-3bc4b2e8-6804-4d1b-9085-b6c25d578467.mp3",
  },
] as const;

export default function PodcastPage() {
  return (
    <div className="page">
      <header className="page-header">
        <p className="eyebrow">PODCAST</p>
        <h1>Podcast：皮皮的空手道</h1>
        <p>
          皮皮和小安聊空手道：四大流派、型與組手，以及現代比賽。每週五早上更新一集，給有基礎的聽眾。
        </p>
      </header>

      <div className="knowledge-grid">
        {EPISODES.map((episode) => (
          <article className="knowledge-card" key={episode.href}>
            <div className="knowledge-meta">
              <Badge>Podcast</Badge>
              <span>{episode.meta}</span>
            </div>
            <h3>{episode.title}</h3>
            <p>{episode.description}</p>
            <div className="card-bottom">
              <a href={episode.href}>{episode.label} →</a>
            </div>
          </article>
        ))}
      </div>

      <div className="source-card">
        <div>
          <h3>訂閱 Podcast</h3>
          <p>
            RSS feed：<a href={FEED_URL}>{FEED_URL}</a>
            <br />
            也可以用{" "}
            <a href="podcast://muse.ai/podcasts/feed/1521608337704908/e6294265-ae54-45e9-8596-2034feace1ef">
              Apple Podcasts
            </a>
            、
            <a href="overcast://x-callback-url/add?url=https%3A%2F%2Fmuse.ai%2Fpodcasts%2Ffeed%2F1521608337704908%2Fe6294265-ae54-45e9-8596-2034feace1ef">
              Overcast
            </a>{" "}
            或{" "}
            <a href="pktc://subscribe/muse.ai/podcasts/feed/1521608337704908/e6294265-ae54-45e9-8596-2034feace1ef">
              Pocket Casts
            </a>{" "}
            開啟訂閱。
          </p>
        </div>
      </div>
    </div>
  );
}
