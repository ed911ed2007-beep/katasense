import { beforeEach, describe, expect, it, vi } from "vitest";
const mocks = vi.hoisted(() => ({ signInWithPassword: vi.fn(), getUser: vi.fn(), create: vi.fn(), redirect: vi.fn((path: string) => { throw new Error(`REDIRECT:${path}`); }) }));
vi.mock("server-only", () => ({}));
vi.mock("@/lib/supabase/server", () => ({ createSupabaseClient: mocks.create }));
vi.mock("next/navigation", () => ({ redirect: mocks.redirect }));
import { login } from "@/app/actions/auth";
import { requireUser } from "@/lib/auth";
import { appMode } from "@/lib/supabase/config";
function credentials() { const form = new FormData(); form.set("email", "person@example.com"); form.set("password", "test-password"); return form; }
beforeEach(() => {
  vi.resetAllMocks(); vi.unstubAllEnvs();
  vi.stubEnv("NEXT_PUBLIC_APP_MODE", "supabase"); vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://example.supabase.co"); vi.stubEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", "test-public-key");
  mocks.create.mockResolvedValue({ auth: { signInWithPassword: mocks.signInWithPassword, getUser: mocks.getUser } });
});
describe("authentication boundaries", () => {
  it("does not contact auth in demo mode", async () => {
    vi.stubEnv("NEXT_PUBLIC_APP_MODE", "demo"); expect((await login({ message: "" }, credentials())).message).toContain("尚未設定"); expect(mocks.create).not.toHaveBeenCalled();
  });
  it("uses the same generic message for rejected credentials", async () => {
    mocks.signInWithPassword.mockResolvedValue({ error: { message: "sensitive provider message" } });
    expect((await login({ message: "" }, credentials())).message).toBe("無法登入，請確認 Email、密碼及帳號驗證狀態。");
  });
  it("redirects after successful authentication", async () => {
    mocks.signInWithPassword.mockResolvedValue({ error: null });
    await expect(login({ message: "" }, credentials())).rejects.toThrow("REDIRECT:/dashboard");
  });
  it("rejects missing and forged sessions before data access", async () => {
    mocks.getUser.mockResolvedValue({ data: { user: null }, error: { message: "invalid JWT" } });
    await expect(requireUser()).rejects.toThrow("REDIRECT:/login");
  });
  it("requires a server-verified identity", async () => {
    mocks.getUser.mockResolvedValue({ data: { user: { id: "owner" } }, error: null });
    expect((await requireUser()).user.id).toBe("owner");
  });
  it("fails closed on a misspelled mode", () => { vi.stubEnv("NEXT_PUBLIC_APP_MODE", "supabse"); expect(() => appMode()).toThrow(); });
});
