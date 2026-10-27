import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";

import type { PersonalTrainingRepository, TrainingRecord } from "@/lib/training";
const columns = "id,title,recorded_at,notes";
export class SupabaseTrainingRepository implements PersonalTrainingRepository {
  constructor(private client: SupabaseClient, private userId: string) {}
  async list(): Promise<TrainingRecord[]> {
    const { data, error } = await this.client.from("training_sessions").select(columns).eq("athlete_id", this.userId).order("recorded_at", { ascending: false }).limit(100);
    if (error) throw new Error("無法讀取訓練紀錄，請稍後重試。");
    return data ?? [];
  }
  async find(id: string): Promise<TrainingRecord | null> {
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)) return null;
    const { data, error } = await this.client.from("training_sessions").select(columns).eq("athlete_id", this.userId).eq("id", id).maybeSingle();
    if (error) throw new Error("無法讀取訓練紀錄，請稍後重試。");
    return data;
  }
  async create(input: { title: string; recordedAt: string; notes: string }): Promise<string> {
    const { data, error } = await this.client.from("training_sessions").insert({ athlete_id: this.userId, title: input.title, recorded_at: input.recordedAt, notes: input.notes || null }).select("id").single();
    if (error || !data) throw new Error("無法儲存訓練紀錄，請稍後重試。");
    return data.id;
  }
}
