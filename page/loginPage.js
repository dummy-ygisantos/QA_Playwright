import { test, expect } from '../page/basePage';
import { screenshot_info } from '../tests/helper';
import { login_paths } from '../tests/variables';
export default class loginPagePortal {
    constructor() {}

    async loginToPortal(page, strEmail, strPassword) {
        console.log('Function loginToPortal started');
        await test.step(`[TEST STEP] "Login to Client Portal"`, async () => {
            await page.locator(login_paths.txt_username).click();
            await page.locator(login_paths.txt_username).fill(strEmail);
            await page.locator(login_paths.txt_password).click();
            await page.locator(login_paths.txt_password).fill(strPassword);
            await page.locator(login_paths.btn_submit).click();
        });

        await screenshot_info(page, 'Login to Portal');
        console.log('Function loginToPortal completed');
    }
}