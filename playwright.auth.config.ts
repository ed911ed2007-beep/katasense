import { defineConfig, devices } from "@playwright/test";
export default defineConfig({
  testDir: "./tests/auth-e2e",
  use: { baseURL: "http://localhost:3101", trace: "on-first-retry" },
  webServer: {
    command: "npm run dev -- --port 3101",
    url: "http://localhost:3101/login",
    reuseExistingServer: false,
    env: {
      NEXT_PUBLIC_APP_MODE: "supabase",
      NEXT_PUBLIC_SUPABASE_URL: "http://127.0.0.1:54329",
      NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "test-public-key",
      NEXT_PUBLIC_SUPABASE_ANON_KEY: "",
    },
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
});
