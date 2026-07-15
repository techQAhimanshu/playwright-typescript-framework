import { Page, Locator, expect } from '@playwright/test';

export class BasePage {

    protected page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async click(locator: Locator) {
        await locator.click();
    }

    async fill(locator: Locator, value: string) {
        await locator.fill(value);
    }

    async type(locator: Locator, value: string) {
        await locator.pressSequentially(value);
    }

    async getText(locator: Locator): Promise<string> {
        return await locator.textContent() ?? '';
    }

    async isVisible(locator: Locator) {
        await expect(locator).toBeVisible();
    }

    async waitForPageLoad() {
        await this.page.waitForLoadState('networkidle');
    }
}