import Link from "next/link";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/auth/LoginForm";
import { appMode, supabaseConfig } from "@/lib/supabase/config";
import { createSupabaseClient } from "@/lib/supabase/server";
export const metadata = { title: "登入｜KataSense" };
export const dynamic = "force-dynamic";
export default async function LoginPage() {
  const ready = appMode() === "supabase" && !!supabaseConfig();
  if (ready) {
    const client = await createSupabaseClient();
    const { data } = await client.auth.getUser();
    if (data.user) redirect("/dashboard");
  }
  return <div className="page narrow"><header className="page-header"><p className="eyebrow">YOUR PRACTICE</p><h1>登入 KataSense</h1><p>登入後管理自己的文字訓練紀錄。</p></header>{ready ? <><LoginForm /><p>使用已建立並完成驗證的帳號。需要開通帳號或重設密碼時，請聯絡管理者。</p></> : <section className="notice"><h2>登入服務尚未啟用</h2><p>目前可先瀏覽公開內容與示範工作台。</p></section>}<Link className="text-link" href="/sessions/demo">檢視示範工作台 →</Link></div>;
}
