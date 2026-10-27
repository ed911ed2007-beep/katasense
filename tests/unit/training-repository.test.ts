import { describe, expect, it, vi } from "vitest";
vi.mock("server-only", () => ({}));
import { SupabaseTrainingRepository } from "@/lib/supabase/training";
import type { SupabaseClient } from "@supabase/supabase-js";
function fixture() {
  const query = { select: vi.fn(), eq: vi.fn(), order: vi.fn(), limit: vi.fn(), maybeSingle: vi.fn(), insert: vi.fn(), single: vi.fn() };
  query.select.mockReturnValue(query); query.eq.mockReturnValue(query); query.order.mockReturnValue(query); query.insert.mockReturnValue(query);
  const from = vi.fn(() => query);
  return { query, from, repo: new SupabaseTrainingRepository({ from } as unknown as SupabaseClient, "verified-owner") };
}
describe("private training adapter", () => {
  it("scopes list queries to the verified user and limits results", async () => { const { repo, query } = fixture(); query.limit.mockResolvedValue({ data: [], error: null }); expect(await repo.list()).toEqual([]); expect(query.eq).toHaveBeenCalledWith("athlete_id", "verified-owner"); expect(query.limit).toHaveBeenCalledWith(100); });
  it("does not present database failure as an empty collection", async () => { const { repo, query } = fixture(); query.limit.mockResolvedValue({ data: null, error: { message: "private SQL details" } }); await expect(repo.list()).rejects.toThrow("無法讀取"); });
  it("ignores malformed ids without a database query", async () => { const { repo, from } = fixture(); expect(await repo.find("not-a-uuid")).toBeNull(); expect(from).not.toHaveBeenCalled(); });
  it("uses a verified owner for inserts", async () => { const { repo, query } = fixture(); query.single.mockResolvedValue({ data: { id: "new-id" }, error: null }); expect(await repo.create({ title: "Practice", recordedAt: "2026-10-27", notes: "" })).toBe("new-id"); expect(query.insert).toHaveBeenCalledWith({ athlete_id: "verified-owner", title: "Practice", recorded_at: "2026-10-27", notes: null }); });
});
