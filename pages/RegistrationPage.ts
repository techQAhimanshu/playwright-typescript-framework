import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class RegistrationPage extends BasePage {

    // --------------------------
    // Signup Page
    // --------------------------

    readonly signupName: Locator;
    readonly signupEmail: Locator;
    readonly signupButton: Locator;

    // --------------------------
    // Account Information
    // --------------------------

    readonly mrRadio: Locator;
    readonly password: Locator;

    // --------------------------
    // Address Information
    // --------------------------

    readonly firstName: Locator;
    readonly lastName: Locator;
    readonly company: Locator;
    readonly address: Locator;
    readonly country: Locator;
    readonly state: Locator;
    readonly city: Locator;
    readonly zipcode: Locator;
    readonly mobileNumber: Locator;

    // --------------------------
    // Buttons
    // --------------------------

    readonly createAccountButton: Locator;

    // --------------------------
    // Success Message
    // --------------------------

    readonly accountCreatedMessage: Locator;

    constructor(page: Page) {

        super(page);

        // Signup Page
        this.signupName = page.locator('[data-qa="signup-name"]');
        this.signupEmail = page.locator('[data-qa="signup-email"]');
        this.signupButton = page.locator('[data-qa="signup-button"]');

        // Account Information
        this.mrRadio = page.locator('#id_gender1');
        this.password = page.locator('#password');

        // Address Information
        this.firstName = page.locator('#first_name');
        this.lastName = page.locator('#last_name');
        this.company = page.locator('#company');
        this.address = page.locator('#address1');
        this.country = page.locator('#country');
        this.state = page.locator('#state');
        this.city = page.locator('#city');
        this.zipcode = page.locator('#zipcode');
        this.mobileNumber = page.locator('#mobile_number');

        // Buttons
        this.createAccountButton = page.locator('[data-qa="create-account"]');

        // Success Message
        this.accountCreatedMessage = page.locator('h2[data-qa="account-created"]');
    }

    /**
     * Enter signup details on Login/Signup page
     */
    async enterSignupDetails(name: string, email: string) {

        await this.fill(this.signupName, name);
        await this.fill(this.signupEmail, email);
        await this.click(this.signupButton);

    }

    /**
     * Fill account information
     */
    async fillAccountInformation(password: string) {

        await this.click(this.mrRadio);
        await this.fill(this.password, password);

    }

    /**
     * Fill address information
     */
    async fillAddressInformation(
        

        firstName: string,
        lastName: string,
        company: string,
        address: string,
        country: string,
        state: string,
        city: string,
        zipcode: string,
        mobile: string

    ) {
        
        await this.fill(this.firstName, firstName);
        await this.fill(this.lastName, lastName);
        await this.fill(this.company, company);
        await this.fill(this.address, address);

        await this.country.selectOption(country);

        await this.fill(this.state, state);
        await this.fill(this.city, city);
        await this.fill(this.zipcode, zipcode);
        await this.fill(this.mobileNumber, mobile);

    }

    /**
     * Click Create Account button
     */
    async clickCreateAccount() {

        await this.click(this.createAccountButton);

    }

    /**
     * Verify account created successfully
     */
    async verifyAccountCreated() {

        await this.isVisible(this.accountCreatedMessage);

    }

}