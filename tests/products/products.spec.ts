import { test } from '../../fixtures/baseTest';
import * as allure from 'allure-js-commons';

import  {ProductDataProvider}  from '../../data/ProductDataProvider';
console.log("ProductDataProvider =", ProductDataProvider);

const productData = ProductDataProvider.getProductData();

test.describe('Products Module', () => {

    for (const data of productData) {

        if (data.Execute !== 'Y') {
            continue;
        }

        test(`${data.TestCaseID} - ${data.Scenario}`, async ({

            homePage,
            productPage

        }) => {

            await allure.owner('QA Automation');
            await allure.feature('Products');
            await allure.story(data.Scenario);
            await allure.severity('critical');
            await allure.label('TestCase', data.TestCaseID);

            await homePage.navigateToHomePage();

            switch (data.Scenario) {

                case 'View All Products':
                    console.log(productPage);
                    console.log(typeof productPage.openProductsPage);

                    await productPage.openProductsPage();
                    await productPage.verifyProductsPage();

                    break;

                case 'Search Existing Product':

                    await productPage.openProductsPage();
                    await productPage.searchProduct(data.SearchText);
                    await productPage.verifySearchResults();

                    break;

                case 'View Product Details':

                    await productPage.openProductsPage();
                    await productPage.openFirstProduct();

                    break;

                case 'Add Product To Cart':

                    await productPage.openProductsPage();
                    await productPage.addFirstProductToCart();

                    break;

            }

        });

    }

});