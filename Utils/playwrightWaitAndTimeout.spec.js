const { test, expect } = require('@playwright/test');

test('End to end test', async ({ page }) => {

    const products = page.locator('.card-body');
    const username = 'satishteli2000@gmail.com';
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    await page.getByPlaceholder('email@example.com').fill(username);
    await page.getByPlaceholder('enter your passsword').fill('Satish@1992');
    await page.getByRole('button', { name: 'Login' }).click();
    await products.first().waitFor();
    await products.filter({ hasText: 'ADIDAS ORIGINAL' }).getByRole('button', { name: ' Add To Cart' }).click();
    await page.getByRole('listitem').getByRole('button', { name: 'Cart' }).click();
    await expect(page.locator("div li").filter({ hasText: 'ADIDAS ORIGINAL' })).toBeVisible();
    await page.getByRole('button', { name: 'checkout' }).click();
    await page.getByPlaceholder('Select Country').pressSequentially('ind', { delay: 1000 });
    await page.getByRole('button', { name: 'India' }).nth(1).click();
    await page.getByText("PLACE ORDER").click();
    // step level wait it overrirde the global wait time i.e. 5 sec and it will wait for 10 sec for the element to be visible
    await expect(page.getByText('Thankyou for the order.')).toBeVisible({timeout: 10_000});
    const orderID = (await page.locator('.em-spacer-1 .ng-star-inserted').textContent()).replace(/\|/g, '').trim();
    console.log('Order ID:', orderID);
});


test('test level timeout', async ({ page }) => {

    const waitplease= expect.configure({ timeout: 10_000 }); // test level timeout
    const products = page.locator('.card-body');
    const username = 'satishteli2000@gmail.com';
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    await page.getByPlaceholder('email@example.com').fill(username);
    await page.getByPlaceholder('enter your passsword').fill('Satish@1992');
    await page.getByRole('button', { name: 'Login' }).click();
    await products.first().waitFor();
    await products.filter({ hasText: 'ADIDAS ORIGINAL' }).getByRole('button', { name: ' Add To Cart' }).click();
    await page.getByRole('listitem').getByRole('button', { name: 'Cart' }).click();
    await waitplease(page.locator("div li").filter({ hasText: 'ADIDAS ORIGINAL' })).toBeVisible();
    await page.getByRole('button', { name: 'checkout' }).click();
    await page.getByPlaceholder('Select Country').pressSequentially('ind', { delay: 1000 });
    await page.getByRole('button', { name: 'India' }).nth(1).click();
    await page.getByText("PLACE ORDER").click();
    // step level wait it overrirde the global wait time i.e. 5 sec and it will wait for 10 sec for the element to be visible
    await waitplease(page.getByText('Thankyou for the order.')).toBeVisible({timeout: 10_000});
    const orderID = (await page.locator('.em-spacer-1 .ng-star-inserted').textContent()).replace(/\|/g, '').trim();
    console.log('Order ID:', orderID);
});

