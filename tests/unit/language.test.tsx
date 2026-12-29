import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { HomeDemo } from "@/components/home/HomeDemo";

describe("HomeDemo language toggle", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("switches homepage between Traditional Chinese and English and persists the choice", async () => {
    render(<HomeDemo date="2026-12-29" />);
    expect(screen.getByRole("heading", { name: /傳統武道精神/ })).toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: "Switch to English" }));
    expect(screen.getByRole("heading", { name: /spirit of traditional budo/i })).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: "Today's training" }).length).toBeGreaterThan(0);
    expect(window.localStorage.getItem("katasense-lang")).toBe("en");
    expect(document.documentElement.lang).toBe("en");

    // Category filter keeps working in English (stable keys, not labels).
    await userEvent.click(screen.getByRole("button", { name: "Kumite" }));
    expect(screen.getByRole("heading", { name: /Kumite · Coming soon/ })).toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: "切換為繁體中文" }));
    expect(screen.getByRole("heading", { name: /傳統武道精神/ })).toBeInTheDocument();
    expect(window.localStorage.getItem("katasense-lang")).toBe("zh");
    expect(document.documentElement.lang).toBe("zh-Hant");
  });
});
