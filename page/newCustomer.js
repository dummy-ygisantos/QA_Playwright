import { test, expect } from '../page/basePage';
import { screenshot_info, waitAndClick } from '../tests/helper';
import { navigation_paths } from '../tests/variables';
export default class customerPage {
    constructor() {}

    async createCustomer(page) {
        console.log('Function createCustomer started');
        await test.step(`[TEST STEP] "Go to customer page"`, async () => {
            await waitAndClick(page, navigation_paths.btn_customer);
        });

        // await screenshot_info(page, 'Login to Portal');
        console.log('Function createCustomer completed');
    }
}