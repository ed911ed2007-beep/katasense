import { test, expect } from "@playwright/test";
test("unconfigured login never asks for credentials", async ({ page }) => {
  await page.goto("/login");
  await expect(page.getByRole("heading", { name: "登入服務尚未啟用" })).toBeVisible();
  await expect(page.getByLabel("密碼", { exact: true })).toHaveCount(0);
  await page.getByRole("link", { name: "檢視示範工作台 →" }).click();
  await expect(page.getByRole("heading", { name: "影片回顧工作台" })).toBeVisible();
});
