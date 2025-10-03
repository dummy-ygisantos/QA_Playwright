import { test, expect } from "@playwright/test";
import loginPortal from "../page/loginPage";
import newCustomer from "../page/newCustomer"
import { credentials, url,  } from "./variables";
import { waitAndClick } from "./helper";

test("this is a recorded sample script", async ({ page }) => {
    const login = new loginPortal();

    await page.goto(url);
    await login.loginToPortal(page, credentials.username, credentials.password);
});
