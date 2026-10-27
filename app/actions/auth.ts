"use server";
import { redirect } from "next/navigation";
import { createSupabaseClient } from "@/lib/supabase/server";
import { appMode, supabaseConfig } from "@/lib/supabase/config";

export type AuthState = { message: string };
export async function login(_state: AuthState, form: FormData): Promise<AuthState> {
  if (appMode() !== "supabase" || !supabaseConfig()) return { message: "登入服務尚未設定，請稍後再試。" };
  const email = String(form.get("email") ?? "").trim();
  const password = String(form.get("password") ?? "");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 || !password || password.length > 1024) return { message: "請輸入有效的 Email 與密碼。" };
  try {
    const client = await createSupabaseClient();
    const { error } = await client.auth.signInWithPassword({ email, password });
    if (error) return { message: "無法登入，請確認 Email、密碼及帳號驗證狀態。" };
  } catch { return { message: "登入服務暫時無法連線，請稍後再試。" }; }
  redirect("/dashboard");
}
export async function logout(): Promise<AuthState> {
  if (appMode() !== "supabase" || !supabaseConfig()) redirect("/login");
  try {
    const client = await createSupabaseClient();
    const { error } = await client.auth.signOut({ scope: "local" });
    if (error) return { message: "登出失敗，請重試。" };
  } catch { return { message: "暫時無法登出，請重試。" }; }
  redirect("/login");
}
