import { test } from '../../fixtures/baseTest';
import * as allure from 'allure-js-commons';

import { CartDataProvider } from '../../data/CartDataProvider';

const cartData = CartDataProvider.getCartData();

test.describe('Cart Module', () => {

    for (const data of cartData) {

        if (data.Execute !== 'Y') {
            continue;
        }

        test(`${data.TestCaseID} - ${data.Scenario}`, async ({
            homePage,
            productPage,
            cartPage

        }) => {

            await allure.owner('QA Automation');
            await allure.feature('Cart');
            await allure.story(data.Scenario);
              await homePage.navigateToHomePage();

             switch (data.Scenario) {

        case 'Add Single Product':

            await productPage.openProductsPage();

            await productPage.addFirstProductToCart();

            await cartPage.openCart();

            await cartPage.verifyCartPage();

            break;


    case 'Remove Product':

        await homePage.navigateToHomePage();

        await productPage.openProductsPage();

        await productPage.addFirstProductToCart();

        await cartPage.openCart();

        await cartPage.verifyProductPresent();

        await cartPage.removeFirstProduct();

        await cartPage.verifyCartIsEmpty();

        break;

    default:

            console.log(`Scenario not implemented: ${data.Scenario}`);


            // We'll implement scenarios here.

             

    }
        })

    }});