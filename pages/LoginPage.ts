import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { logger } from '../utils/Logger';


    
export class LoginPage extends BasePage {
    
    readonly emailTextBox: Locator;
    readonly passwordTextBox: Locator;
    readonly loginButton: Locator;
    readonly loggedInUser: Locator;
    readonly loginErrorMessage: Locator;

    constructor(page: Page) {
        super(page);
        this.loginErrorMessage =
page.locator('p:has-text("Your email or password is incorrect!")');

        this.emailTextBox = page.locator('input[data-qa="login-email"]');
        this.passwordTextBox = page.locator('input[data-qa="login-password"]');
        this.loginButton = page.locator('button[data-qa="login-button"]');
        this.loggedInUser = page.locator('a:has-text("Logged in as")');
    }

    async enterEmail(email: string) {
        logger.info(`Logging in with email: ${email}`);
        await this.fill(this.emailTextBox, email);
    }

    async enterPassword(password: string) {
        await this.passwordTextBox.fill(password);
    }

    async clickLoginButton() {
       await this.click(this.loginButton);
    }

    async login(email: string, password: string) {
        await this.enterEmail(email);
        await this.enterPassword(password);
        await this.clickLoginButton();
    }

    async verifyUserLoggedIn() {
        await this.isVisible(this.loggedInUser);
    }
    async verifyInvalidLoginError() {

    await expect(this.loginErrorMessage)
        .toBeVisible();

}
}