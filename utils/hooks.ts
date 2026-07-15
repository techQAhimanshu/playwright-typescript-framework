import { test } from '@playwright/test';
import * as allure from 'allure-js-commons';

test.afterEach(async ({ page }, testInfo) => {

    if (testInfo.status !== testInfo.expectedStatus) {

        const screenshot = await page.screenshot({
            fullPage: true
        });

        await allure.attachment(
            'Failure Screenshot',
            screenshot,
            'image/png'
        );
    }

});