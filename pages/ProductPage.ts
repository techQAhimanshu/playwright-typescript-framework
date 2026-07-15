import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductPage extends BasePage {

    readonly productsMenu: Locator;
    readonly allProductsTitle: Locator;

    readonly searchInput: Locator;
    readonly searchButton: Locator;

    readonly searchedProductsTitle: Locator;

    readonly firstViewProductButton: Locator;
    readonly firstAddToCartButton: Locator;

    readonly continueShoppingButton: Locator;
    readonly viewCartLink: Locator;

    constructor(page: Page) {

        super(page);

        this.productsMenu = page.getByRole('link', { name: ' Products' })

        this.allProductsTitle = page.locator('h2.title:text("All Products")');
    
        this.searchInput = page.getByRole('textbox', { name: 'Search Product' })

        this.searchButton = page.locator('#submit_search');

        this.searchedProductsTitle =
            page.locator('h2.title:text("Searched Products")');

        this.firstViewProductButton =
            page.locator('a[href*="/product_details/"]').first();

        this.firstAddToCartButton =
            page.getByText('Add to cart').first()

        this.continueShoppingButton =
            page.locator('button:has-text("Continue Shopping")');

        this.viewCartLink =
            page.locator('u:has-text("View Cart")');
    }
    async openProductsPage() {

    await this.click(this.productsMenu);

}

async verifyProductsPage() {

    await this.isVisible(this.allProductsTitle);

}

async searchProduct(product: string) {

    await this.fill(this.searchInput, product);

    await this.click(this.searchButton);

}

async verifySearchResults() {

    await this.isVisible(this.searchedProductsTitle);

}

async openFirstProduct() {

    await this.click(this.firstViewProductButton);

}

async addFirstProductToCart() {

    // await this.hover(this.firstAddToCartButton);

    await this.click(this.firstAddToCartButton);

}

async continueShopping() {

    await this.click(this.continueShoppingButton);

}

async viewCart() {

    await this.click(this.viewCartLink);

}

}