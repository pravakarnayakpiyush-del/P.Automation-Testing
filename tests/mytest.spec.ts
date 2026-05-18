const { test, expect } = require('@playwright/test');

test('Automation Practice Website Test', async ({ page }) => {

    // Open website
    await page.goto('https://testautomationpractice.blogspot.com/');

    // Maximize-like viewport
    await page.setViewportSize({ width: 1400, height: 900 });

    // Fill Name
    await page.locator('#name').fill('Piyush');

    // Fill Email
    await page.locator('#email').fill('piyush@test.com');

    // Fill Phone
    await page.locator('#phone').fill('9876543210');

    // Fill Address
    await page.locator('#textarea').fill('Bhubaneswar, Odisha');

    // Select Gender
    await page.locator('#male').check();

    // Wait 2 seconds
    await page.waitForTimeout(2000);

});
