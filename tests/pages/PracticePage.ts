import { Page, Locator } from '@playwright/test';

export default class PracticePage {

    readonly page: Page;

    // Locators
    readonly nameInput: Locator;
    readonly emailInput: Locator;
    readonly phoneInput: Locator;
    readonly addressInput: Locator;
    readonly maleRadio: Locator;

    constructor(page: Page) {

        this.page = page;

        this.nameInput = page.locator('#name');
        this.emailInput = page.locator('#email');
        this.phoneInput = page.locator('#phone');
        this.addressInput = page.locator('#textarea');
        this.maleRadio = page.locator('#male');
    }

    async openWebsite(): Promise<void> {

        await this.page.goto('https://testautomationpractice.blogspot.com/');
    }

    async enterName(name: string): Promise<void> {

        await this.nameInput.fill(name);
    }

    async enterEmail(email: string): Promise<void> {

        await this.emailInput.fill(email);
    }

    async enterPhone(phone: string): Promise<void> {

        await this.phoneInput.fill(phone);
    }

    async enterAddress(address: string): Promise<void> {

        await this.addressInput.fill(address);
    }

    async selectMaleGender(): Promise<void> {

        await this.maleRadio.check();
    }

    async getNameValue(): Promise<string> {

        return await this.nameInput.inputValue();
    }
}