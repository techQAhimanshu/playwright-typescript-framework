import { test } from '../../fixtures/baseTest';
import * as allure from 'allure-js-commons';

import { ContactUsDataProvider } from '../../data/ContactUsDataProvider';

const contactData = ContactUsDataProvider.getContactUsData();

test.describe('Contact Us Module', () => {

    for (const data of contactData) {

        if (data.Execute !== 'Y') {
            continue;
        }

        test(`${data.TestCaseID} - ${data.Subject}`, async ({

            homePage,
            contactUsPage

        }) => {

            await allure.owner('QA Automation'  );

            await allure.feature('Contact Us');

            await allure.story('Submit Contact Form');

            await allure.severity('normal');

            await allure.label('TestCase', data.TestCaseID);

            await allure.description(data.Subject);

            await homePage.navigateToHomePage();

            await contactUsPage.openContactUs();

            await contactUsPage.fillContactForm(

                data.Name,
                data.Email,
                data.Subject,
                data.Message

            );

            await contactUsPage.submitForm();

            await contactUsPage.verifySuccessMessage();

        });

    }

});