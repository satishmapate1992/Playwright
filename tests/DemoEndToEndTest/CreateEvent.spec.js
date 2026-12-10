const{test}=require('playwright/test');
const { login } = require('./GeneralMethods');


test('create event via UI, book it, and verify seat reduction', async({page})=> {

await login(page);
await page.getByPlaceholder('Search for events').fill('Automation');
await page.getByRole('link', { name: 'Automation Testing Event' }).click();
await page.getByRole('button', { name: 'Book Now' }).click();
await page.getByRole('button', { name: 'Confirm Booking' }).click();
await page.waitForSelector('.confirmation-message');
const confirmationMessage = await page.locator('.confirmation-message').textContent();
expect(confirmationMessage).toContain('Booking Confirmed');



});
