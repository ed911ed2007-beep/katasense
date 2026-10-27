"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireUser } from "@/lib/auth";
import { parseSessionInput } from "@/lib/session-input";
import { SupabaseTrainingRepository } from "@/lib/supabase/training";
export async function createSession(_state: { message: string }, form: FormData): Promise<{ message: string }> {
  const { client, user } = await requireUser();
  const input = parseSessionInput(form);
  if (!input) return { message: "請檢查訓練名稱（1–100 字）、日期與筆記（最多 4000 字）。" };
  let id: string;
  try { id = await new SupabaseTrainingRepository(client, user.id).create(input); }
  catch { return { message: "儲存失敗，請確認連線後重試。" }; }
  revalidatePath("/dashboard");
  redirect(`/sessions/${id}`);
}
