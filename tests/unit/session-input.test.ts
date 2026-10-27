import { describe, expect, it } from "vitest";
import { parseSessionInput } from "@/lib/session-input";
function input(date = "2026-10-27", title = "步法練習", notes = "下次再觀察") {
  const form = new FormData();
  form.set("date", date); form.set("title", title); form.set("notes", notes);
  return form;
}
describe("training form validation", () => {
  it("stores Taipei calendar dates without shifting them", () => {
    expect(parseSessionInput(input())).toEqual({ title: "步法練習", recordedAt: "2026-10-26T16:00:00.000Z", notes: "下次再觀察" });
  });
  it("rejects impossible dates and oversized or empty values", () => {
    for (const form of [input("2026-02-30"), input("2026-13-01"), input("not-date"), input("2026-10-27", "  "), input("2026-10-27", "x".repeat(101)), input("2026-10-27", "valid", "x".repeat(4001))]) expect(parseSessionInput(form)).toBeNull();
  });
});
