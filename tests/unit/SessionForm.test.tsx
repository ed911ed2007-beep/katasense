import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ createSession: vi.fn() }));
vi.mock("@/app/actions/training", () => ({ createSession: mocks.createSession }));
import { SessionForm } from "@/components/training/SessionForm";

afterEach(() => { cleanup(); vi.resetAllMocks(); });

describe("personal session form recovery", () => {
  it("retains all fields after a failed save and submits corrected notes on retry", async () => {
    mocks.createSession.mockResolvedValue({ message: "儲存失敗，請確認連線後重試。" });
    render(<SessionForm />);
    const user = userEvent.setup();
    const title = screen.getByLabelText("訓練名稱");
    const date = screen.getByLabelText("訓練日期");
    const notes = screen.getByLabelText("練習筆記");
    await user.type(title, "平安初段");
    fireEvent.change(date, { target: { value: "2026-10-29" } });
    await user.type(notes, "轉向練習\n下次注意重心");
    await user.click(screen.getByRole("button", { name: "儲存訓練紀錄" }));
    expect(await screen.findByRole("status")).toHaveTextContent("儲存失敗");
    expect(title).toHaveValue("平安初段");
    expect(date).toHaveValue("2026-10-29");
    expect(notes).toHaveValue("轉向練習\n下次注意重心");
    await user.type(notes, "與步幅");
    await user.click(screen.getByRole("button", { name: "儲存訓練紀錄" }));
    expect(mocks.createSession).toHaveBeenCalledTimes(2);
    const submitted = mocks.createSession.mock.calls[1][1] as FormData;
    expect(submitted.get("title")).toBe("平安初段");
    expect(submitted.get("date")).toBe("2026-10-29");
    expect(submitted.get("notes")).toBe("轉向練習\n下次注意重心與步幅");
  });

  it("prevents duplicate submission while saving and preserves input after validation errors", async () => {
    let finish!: (value: { message: string }) => void;
    mocks.createSession.mockImplementation(() => new Promise(resolve => { finish = resolve; }));
    render(<SessionForm />);
    const user = userEvent.setup();
    await user.type(screen.getByLabelText("訓練名稱"), "   ");
    fireEvent.change(screen.getByLabelText("訓練日期"), { target: { value: "2026-10-29" } });
    await user.click(screen.getByRole("button", { name: "儲存訓練紀錄" }));
    const saving = screen.getByRole("button", { name: "儲存中…" });
    expect(saving).toBeDisabled();
    await user.click(saving);
    expect(mocks.createSession).toHaveBeenCalledTimes(1);
    await act(async () => { finish({ message: "請檢查訓練名稱（1–100 字）、日期與筆記（最多 4000 字）。" }); });
    expect(screen.getByRole("status")).toHaveTextContent("請檢查訓練名稱");
    expect(screen.getByLabelText("訓練名稱")).toHaveValue("   ");
    expect(screen.getByLabelText("訓練日期")).toHaveValue("2026-10-29");
    expect(screen.getByRole("button", { name: "儲存訓練紀錄" })).toBeEnabled();
  });
});
