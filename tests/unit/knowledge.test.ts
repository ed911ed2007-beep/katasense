import { describe, expect, it } from "vitest";
import { MockKnowledgeRepository, filterKnowledge, selectDaily, taipeiDate } from "@/lib/knowledge";
import { CRITERIA } from "@/lib/content";
describe("knowledge content boundary", () => {
  it("exposes independent editorial content with valid criterion links and no verified claims", async () => { const items = await new MockKnowledgeRepository().list(); expect(new Set(items.map(item => item.slug)).size).toBe(items.length); expect(items.every(item => item.evidenceStatus === "DESIGN_INFERENCE" && item.source.checkedAt === null && item.source.officialSource === null && item.criterionSlugs.every(slug => CRITERIA.some(criterion => criterion.slug === slug)))).toBe(true); });
  it("combines search and category and supports no results", async () => { const items = await new MockKnowledgeRepository().list(); expect(filterKnowledge(items, "  轉向  ", "動作銜接").map(item => item.slug)).toEqual(["transition-notes"]); expect(filterKnowledge(items, "轉向", "練習方法")).toEqual([]); });
  it("selects daily content consistently across Taipei midnight and empty content", async () => { const items = await new MockKnowledgeRepository().list(); expect(taipeiDate(new Date("2026-10-23T16:01:00Z"))).toBe("2026-10-24"); expect(selectDaily(items, "2026-10-24")).toEqual(selectDaily(items, "2026-10-24")); expect(selectDaily(items, "2026-10-24")).not.toEqual(selectDaily(items, "2026-10-25")); expect(selectDaily([], "2026-10-24")).toBeUndefined(); });
  it("does not expose mutable repository fixtures", async () => { const repo = new MockKnowledgeRepository(); const items = await repo.list(); items[0].title = "changed"; expect((await repo.list())[0].title).not.toBe("changed"); expect(await repo.find("unknown")).toBeUndefined(); });
});
