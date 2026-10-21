import { test,expect } from "@playwright/test";
test("home reaches criteria",async({page})=>{await page.goto("/");await page.getByRole("link",{name:"探索十項觀察"}).click();await expect(page.getByRole("heading",{name:"十項人工觀察指標"})).toBeVisible()});
test("rules expose source status",async({page})=>{await page.goto("/rules");await expect(page.getByText("2026 MASTER COPY V2")).toBeVisible();await expect(page.getByText("待逐條查核")).toBeVisible()});
test("workbench marker interaction",async({page})=>{await page.goto("/sessions/demo");await page.getByRole("button",{name:/00:34 動作轉換/}).click();await expect(page.getByText("轉向前的預備動作可再收斂。")).toBeVisible()});
test("mobile has no horizontal overflow",async({page})=>{await page.setViewportSize({width:360,height:800});for(const path of ["/","/rules","/sessions/demo"]){await page.goto(path);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth)).toBe(true)}});
