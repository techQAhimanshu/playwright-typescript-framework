
import { HomePage } from '../../pages/HomePage';
import { LoginPage } from '../../pages/LoginPage';
import { LoginDataProvider } from '../../data/LoginDataProvider';
import { test, expect } from '../../fixtures/baseTest';
import * as allure from "allure-js-commons";

const loginData = LoginDataProvider.getLoginData();
test.describe('Login Module', () => {
    

    for (const data of loginData) {

        if (data.Execute !== 'Y') {
            continue;
        }

        test(`${data.TestCaseID} - ${data.Scenario}`, async ({ homePage, loginPage }) => {
              // ===== Allure Metadata =====
              await allure.label("TestCase", data.TestCaseID);
    await allure.owner("QA Automation");
    await allure.feature("Authentication");
    await allure.story("Login");
    await allure.severity("critical");
    await allure.description(`Scenario: ${data.Scenario}`);
    await allure.label("TestCase", data.TestCaseID);
    await allure.tag("Regression");
    await allure.tag("Excel Driven");
    await allure.parameter("Email", data.Email);

            await homePage.navigateToHomePage();

            await homePage.clickSignupLogin();

            await loginPage.login(
                data.Email,
                data.Password
            );

            if (data.ExpectedResult === 'PASS') {

                
    await loginPage.verifyUserLoggedIn();

} else {

    await loginPage.verifyInvalidLoginError();


            }

        });

    }

});