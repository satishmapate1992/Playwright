import { test, expect } from '@playwright/test';

test('Playwright special Locator', async ({ page }) => {

    await page.goto('https://rahulshettyacademy.com/angularpractice/');
    await page.locator('div[class="form-group"] input[name="name"]').type('John Doe');
    await page.locator('input[name="email"]').type('john.doe@example.com');
    await page.getByLabel('Password').type('123456');
    await page.getByLabel('Check me out if you Love IceCreams!').click();
    await page.getByLabel('Gender').selectOption('Male');
    await page.getByLabel('Employed').click();
    await page.getByRole('button', { name: 'Submit' }).click();
    await page.getByText('Success! The Form has been submitted successfully!.').isVisible();    
    await page.getByRole('link', { name: 'Shop' }).click();
    await page.locator('app-card').filter({ hasText: 'Nokia Edge' }).getByRole('button').click();
    // await page.pause();




});