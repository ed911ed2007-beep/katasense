export function appMode() {
  const mode = process.env.NEXT_PUBLIC_APP_MODE ?? "demo";
  if (mode !== "demo" && mode !== "supabase") throw new Error("NEXT_PUBLIC_APP_MODE 必須為 demo 或 supabase");
  return mode;
}
export function supabaseConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  try { const parsed = new URL(url); if (!["https:", "http:"].includes(parsed.protocol)) return null; } catch { return null; }
  return { url, key };
}
