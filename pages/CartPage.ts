import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {

    readonly cartMenu: Locator;
    readonly cartTable: Locator;
    readonly removeButton: Locator;
    readonly proceedToCheckoutButton: Locator;
    readonly emptyCartMessage: Locator;
    readonly firstProductRow: Locator;
    readonly cartEmptyText: Locator;

    constructor(page: Page) {

        super(page);
        this.firstProductRow = page.locator('#product-1');

        this.cartEmptyText = page.locator('#empty_cart p');

        this.cartMenu =page.getByRole('link', { name: ' Cart' })

        this.cartTable =page.getByRole('link', { name: 'View Cart' });

        this.removeButton = page.locator('.cart_quantity_delete').first();

        this.proceedToCheckoutButton =
            page.locator('a:has-text("Proceed To Checkout")');

        this.emptyCartMessage =
            page.locator('#empty_cart');

    }

    async openCart() {

        await this.click(this.cartMenu);

    }

    async verifyCartPage() {

        await this.isVisible(this.cartTable);

    }

    async removeFirstProduct() {

        await this.click(this.removeButton);

    }

    async clickProceedToCheckout() {

        await this.click(this.proceedToCheckoutButton);

    }
    async verifyProductPresent() {

    await this.isVisible(this.firstProductRow);

}

async verifyCartIsEmpty() {

    await this.isVisible(this.cartEmptyText);

}

}