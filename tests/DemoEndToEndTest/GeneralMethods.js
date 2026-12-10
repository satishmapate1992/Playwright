const { expect } = require('playwright/test');
const BASE_URL = 'https://rahulshettyacademy.com';
const USER_NAME = 'satishteli2000@gmail.com';
const PASSWORD = 'Satish@1992';

class GeneralMethods {
async login(page) {
    // Navigate to the app login page and perform login
    await page.goto(`${BASE_URL}/login`);
    await page.locator('#email').fill(USER_NAME);
    await page.locator('#password').fill(PASSWORD);
    await page.locator('#login-btn').click();
    await expect(page.locator("div a[href*='/events'] span")).toBeVisible;
}
}  


module.exports = { GeneralMethods };


