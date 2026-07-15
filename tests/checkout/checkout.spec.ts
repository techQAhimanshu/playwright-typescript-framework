import { test } from '../../fixtures/baseTest';
import * as allure from 'allure-js-commons';

import { CheckoutDataProvider } from '../../data/CheckoutDataProvider';

const checkoutData = CheckoutDataProvider.getCheckoutData();

test.describe('Checkout Module', () => {

    for (const data of checkoutData) {

        if (data.Execute !== 'Y') {
            continue;
        }

        test(`${data.TestCaseID} - ${data.Scenario}`, async ({

            page,
            homePage,
            checkoutPage

        }) => {

            await allure.owner('QA Automation');

            await allure.feature('Checkout');

            await allure.story(data.Scenario);

            await allure.severity('critical');

            await allure.label('TestCase', data.TestCaseID);

            await allure.description(data.Scenario);

            await homePage.navigateToHomePage();

            await checkoutPage.openCart();

            switch (data.Scenario) {

                case 'Proceed To Checkout':

                    await checkoutPage.clickProceedToCheckout();

                    break;

                case 'Place Order':

                    await checkoutPage.clickProceedToCheckout();

                    await checkoutPage.clickPlaceOrder();

                    await checkoutPage.enterPaymentDetails(

                        data.Name,
                        data.CardNumber,
                        data.CVC,
                        data.ExpiryMonth,
                        data.ExpiryYear

                    );

                    await checkoutPage.clickPayAndConfirmOrder();

                    await checkoutPage.verifyOrderPlaced();

                    break;

            }

            await page.waitForTimeout(3000);

        });

    }

});