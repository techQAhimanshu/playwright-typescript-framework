import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class ContactUsPage extends BasePage {

    readonly contactUsMenu: Locator;
    readonly getInTouchHeading: Locator;

    readonly nameInput: Locator;
    readonly emailInput: Locator;
    readonly subjectInput: Locator;
    readonly messageInput: Locator;

    readonly submitButton: Locator;

    readonly successMessage: Locator;

    constructor(page: Page) {

        super(page);

        this.contactUsMenu = page.locator('a[href="/contact_us"]');

        this.getInTouchHeading =
            page.locator('h2:has-text("Get In Touch")');

        this.nameInput =
            page.locator('[data-qa="name"]');

        this.emailInput =
            page.locator('[data-qa="email"]');

        this.subjectInput =
            page.locator('[data-qa="subject"]');

        this.messageInput =
            page.locator('[data-qa="message"]');

        this.submitButton =
            page.locator('[data-qa="submit-button"]');

        this.successMessage =
            page.locator('.status.alert.alert-success');

    }

    async openContactUs() {

        await this.click(this.contactUsMenu);

        await expect(this.page).toHaveURL(/contact_us/);

        await expect(this.getInTouchHeading).toBeVisible();

    }

    async fillContactForm(

        name: string,
        email: string,
        subject: string,
        message: string

    ) {

        await this.fill(this.nameInput, name);

        await this.fill(this.emailInput, email);

        await this.fill(this.subjectInput, subject);

        await this.fill(this.messageInput, message);

    }

    async submitForm() {

        this.page.once('dialog', async dialog => {

            await dialog.accept();

        });

        await this.click(this.submitButton);

    }

    async verifySuccessMessage() {

        await expect(this.successMessage).toBeVisible();

        await expect(this.successMessage).toContainText(
            'Success'
        );

    }

}