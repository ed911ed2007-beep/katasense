import { test, expect } from "@playwright/test";
// Intentionally uses a fake local Auth URL and no valid session, never real accounts.
for (const path of ["/dashboard", "/sessions/new", "/sessions/10000000-0000-4000-8000-000000000001"]) {
  test(`requires sign-in for ${path}`, async ({ page }) => {
    await page.goto(path);
    await expect(page).toHaveURL(/\/login$/);
    await expect(page.getByLabel("Email", { exact: true })).toBeVisible();
    await expect(page.getByLabel("密碼", { exact: true })).toHaveAttribute("type", "password");
    await expect(page.getByRole("heading", { name: "我的訓練紀錄" })).toHaveCount(0);
  });
}
test("demo workbench remains clearly separated from personal data", async ({ page }) => {
  await page.goto("/sessions/demo");
  await expect(page.getByRole("heading", { name: "影片回顧工作台" })).toBeVisible();
  await expect(page.locator(".session-header").getByText("示範資料", { exact: true })).toBeVisible();
});
test("login fits a mobile screen", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/login");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
});
