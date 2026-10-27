import "server-only";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { supabaseConfig } from "./config";

export async function createSupabaseClient() {
  const config = supabaseConfig();
  if (!config) throw new Error("Supabase 尚未設定");
  const store = await cookies();
  return createServerClient(config.url, config.key, {
    global: { fetch: (input, init) => fetch(input, { ...init, cache: "no-store" }) },
    cookies: {
      getAll: () => store.getAll(),
      setAll(values) {
        // Server Components cannot write cookies; proxy refreshes them before rendering.
        try { values.forEach(({ name, value, options }) => store.set(name, value, options)); } catch { /* Read-only render context. */ }
      },
    },
  });
}
