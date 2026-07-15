import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class CheckoutPage extends BasePage {

    readonly cartMenu: Locator;
    readonly proceedToCheckoutButton: Locator;
    readonly placeOrderButton: Locator;

    readonly nameOnCard: Locator;
    readonly cardNumber: Locator;
    readonly cvc: Locator;
    readonly expiryMonth: Locator;
    readonly expiryYear: Locator;

    readonly payAndConfirmButton: Locator;

    readonly successMessage: Locator;

    constructor(page: Page) {

        super(page);

        this.cartMenu = page.locator('a[href="/view_cart"]');

        this.proceedToCheckoutButton =
            page.locator('a:has-text("Proceed To Checkout")');

        this.placeOrderButton =
            page.locator('a:has-text("Place Order")');

        this.nameOnCard =
            page.locator('[data-qa="name-on-card"]');

        this.cardNumber =
            page.locator('[data-qa="card-number"]');

        this.cvc =
            page.locator('[data-qa="cvc"]');

        this.expiryMonth =
            page.locator('[data-qa="expiry-month"]');

        this.expiryYear =
            page.locator('[data-qa="expiry-year"]');

        this.payAndConfirmButton =
            page.locator('[data-qa="pay-button"]');

        this.successMessage =
            page.locator('[data-qa="order-placed"]');

    }

    async openCart() {

        await this.click(this.cartMenu);

    }

    async clickProceedToCheckout() {

        await this.click(this.proceedToCheckoutButton);

    }

    async clickPlaceOrder() {

        await this.click(this.placeOrderButton);

    }

    async enterPaymentDetails(

        name: string,
        cardNumber: string,
        cvc: string,
        month: string,
        year: string

    ) {

        await this.fill(this.nameOnCard, name);

        await this.fill(this.cardNumber, cardNumber);

        await this.fill(this.cvc, cvc);

        await this.fill(this.expiryMonth, month);

        await this.fill(this.expiryYear, year);

    }

    async clickPayAndConfirmOrder() {

        await this.click(this.payAndConfirmButton);

    }

    async verifyOrderPlaced() {

        await expect(this.successMessage).toBeVisible();

    }

}