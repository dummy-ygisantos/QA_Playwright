import { test, expect } from "@playwright/test";
import loginPage from "../page/loginPage";
import { expectVisible } from "./helper";

test("this is a recorded sample script", async ({ page }) => {
  const login = new loginPage();
  await page.goto("https://qa.entica.citco.com/");

  await login.loginToPortal(page, 'test', 'testpw')

  // await page.goto('https://qa.entica.citco.com/');
  await page.locator("button").filter({ hasText: "New Request" }).click();
  await page.locator('main input[type="text"]').first().click();
  await page.locator('main input[type="text"]').first().fill("Sample Subject");
  await page.locator("textarea").first().click();
  await page.locator("textarea").first().fill("Sample Note");
  await page.getByLabel("Open").nth(1).click();
  await page.getByRole("option", { name: "Europe" }).getByRole("checkbox").check();
  await page.getByLabel("Close").click();
  await page.getByLabel("Open").nth(2).click();
  await page.getByRole("checkbox").check();
  await page.getByLabel("Close").click();
  await page.getByLabel("Open").nth(3).click();
  await page.getByRole("checkbox").check();
  await page.getByLabel("Close").click();
  await page.getByPlaceholder("Select Project").click();
  await page.getByPlaceholder("Select Project").fill("Sample");
  await page.getByRole("option", { name: "Sample Project" }).click();
  await page.locator("button").filter({ hasText: "Submit" }).click();

  await expectVisible(page, `//td//span[contains(text(),"${strNote}")]`);
});
