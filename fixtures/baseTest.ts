import { test as base } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { RegistrationPage } from '../pages/RegistrationPage';
import { ProductPage } from '../pages/ProductPage';
import { CartPage } from '../pages/CartPage';
import { ContactUsPage } from '../pages/ContactUsPage';
import { CheckoutPage } from '../pages/CheckoutPage';

type MyFixtures = {
    homePage: HomePage;
    loginPage: LoginPage;
    registrationPage: RegistrationPage;
    productPage: ProductPage;
    cartPage: CartPage;
    checkoutPage: CheckoutPage;
    contactUsPage: ContactUsPage;
};

export const test = base.extend<MyFixtures>({
    homePage: async ({ page }, use) => {
        await use(new HomePage(page));
    },

    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },
    registrationPage: async ({ page }, use) => {
        await use(new RegistrationPage(page));
    },
    productPage: async ({ page }, use) => {

    await use(new ProductPage(page));

    },
    cartPage: async ({ page }, use) => {

    await use(new CartPage(page));

    },
      checkoutPage: async ({ page }, use) => {
        await use(new CheckoutPage(page));
    },

    contactUsPage: async ({ page }, use) => {
        await use(new ContactUsPage(page));
    }

});

export { expect } from '@playwright/test';