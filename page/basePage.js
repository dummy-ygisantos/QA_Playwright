const base = require('@playwright/test');

import loginPagePortal from '../page/loginPage';
import RequestPagePortal from '../page/requestPage';

exports.test = base.test.extend({
    fixtureData: '',

    basePage: async ({ page }, use) => {
        await use(new BasePage(page));
        await page.close();
    }
});

class BasePage {
    constructor() {
        this.loginPagePortal = new loginPagePortal();
        this.RequestPagePortal = new RequestPagePortal();
    }
}

exports.expect = base.expect;