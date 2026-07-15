import { test, expect } from '../../fixtures/baseTest';
import * as allure from 'allure-js-commons';

import { RegistrationDataProvider } from '../../data/RegistrationDataProvider';
import { RandomDataUtil } from '../../utils/RandomDataUtil';

const registrationData = RegistrationDataProvider.getRegistrationData();

test.describe('Registration Module', () => {

    for (const data of registrationData) {

        if (data.Execute !== 'Y') {
            continue;
        }

        test(`${data.TestCaseID} - ${data.Scenario}`, async ({

            homePage,
            registrationPage

        }) => {

            await allure.owner('QA Automation');

            await allure.feature('Authentication');

            await allure.story('Registration');

            await allure.severity('critical');

            await allure.label('TestCase', data.TestCaseID);

            await allure.description(data.Scenario);

            const email =
                data.Email === 'AUTO'
                    ? RandomDataUtil.generateEmail()
                    : data.Email;

            await homePage.navigateToHomePage();

            await homePage.clickSignupLogin();

            await registrationPage.enterSignupDetails(
                data.Name,
                email
                
            );
            await registrationPage.fillAccountInformation(
    data.Password
);

await registrationPage.fillAddressInformation(
    data.FirstName,
    data.LastName,
    data.Company,
    data.Address,
    data.Country,
    data.State,
    data.City,
    data.Zipcode,
    data.Mobile
);

await registrationPage.clickCreateAccount();

await registrationPage.verifyAccountCreated();
            // We'll continue from here
        });

    }

});