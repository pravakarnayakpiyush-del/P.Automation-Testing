import { Given, When, Then } from '@cucumber/cucumber';
import { strict as assert } from 'assert';

import PracticePage from '../../pages/loginpage';

let practicePage: PracticePage;
let enteredName: string;

Given('User opens the automation practice website', async function () {

    practicePage = new PracticePage(this.page);

    await practicePage.openWebsite();
});

When('User enters name as {string}', async function (name: string) {

    enteredName = name;
    await practicePage.enterName(name);
});

When('User enters email as {string}', async function (email: string) {

    await practicePage.enterEmail(email);
});

When('User enters phone as {string}', async function (phone: string) {

    await practicePage.enterPhone(phone);
});

When('User enters address as {string}', async function (address: string) {

    await practicePage.enterAddress(address);
});

When('User selects male gender', async function () {

    await practicePage.selectMaleGender();
});

Then('User form should be filled successfully', async function () {

    const actualName = await practicePage.getNameValue();

    assert.equal(actualName, enteredName);

    await this.page.waitForTimeout(3000);
});