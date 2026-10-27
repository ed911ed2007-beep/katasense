export type SessionInput = { title: string; recordedAt: string; notes: string };
export function parseSessionInput(form: FormData): SessionInput | null {
  const title = String(form.get("title") ?? "").trim();
  const date = String(form.get("date") ?? "");
  const notes = String(form.get("notes") ?? "").trim();
  if (!title || title.length > 100 || notes.length > 4000 || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return null;
  const parsed = new Date(`${date}T00:00:00+08:00`);
  if (!Number.isFinite(parsed.getTime()) || new Date(parsed.getTime() + 8 * 3600000).toISOString().slice(0, 10) !== date) return null;
  return { title, recordedAt: parsed.toISOString(), notes };
}
