import "server-only";
import { redirect } from "next/navigation";
import { createSupabaseClient } from "@/lib/supabase/server";
import { appMode, supabaseConfig } from "@/lib/supabase/config";

export async function requireUser() {
  if (appMode() !== "supabase" || !supabaseConfig()) redirect("/login");
  const client = await createSupabaseClient();
  const { data, error } = await client.auth.getUser();
  if (error || !data.user) redirect("/login");
  return { client, user: data.user };
}
