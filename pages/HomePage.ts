import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {

    readonly signupLoginLink: Locator;

    constructor(page: Page) {
        super(page);

        this.signupLoginLink = page.locator('a[href="/login"]');
    }

    async navigateToHomePage() {
        await this.page.goto('/');
    }

    async clickSignupLogin() {
        await this.signupLoginLink.click();
    }

    async verifyHomePageLoaded() {
        await expect(this.page).toHaveURL('/');
    }
}