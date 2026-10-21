import Link from "next/link";

export function EmptyState({ title, body, href = "/sessions/new", action = "建立第一筆訓練" }: { title: string; body: string; href?: string; action?: string }) {
  return <section className="empty-state"><span aria-hidden="true">◇</span><h2>{title}</h2><p>{body}</p><Link className="button button--secondary" href={href}>{action}</Link></section>;
}
