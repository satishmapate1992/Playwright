const { test, expect } = require('@playwright/test');

let context;
let page;
let products;
let webContext
const username = 'satishteli2000@gmail.com';

test.beforeAll(async ({ browser }) => {

// shift + ctrl + P (debug npm script) for debugging API script.

    context = await browser.newContext();
    page = await context.newPage();
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    await page.locator('#userEmail').fill(username);
    await page.locator('#userPassword').fill('Satish@1992');
    await page.locator('#login').click();
    await page.waitForURL('**/dashboard/**');
  //  await products.first().waitFor(); 
    await context.storageState({ path: 'state.json' });
    webContext = await browser.newContext({ storageState: 'state.json' });

});


test('End to end test', async () => {
   
    page = await webContext.newPage();
     await page.goto('https://rahulshettyacademy.com/client');
    products = page.locator('.card-body');
    const productTitles = products.locator('b');
    const allProductTitles = await productTitles.allTextContents();
    console.log('All product titles:', allProductTitles);
    const productCount = await products.count();
    console.log('Number of products:', productCount);
    for (let i = 0; i < productCount; i++) {
        const productTitle = await productTitles.nth(i).textContent();
        if (productTitle === 'ZARA COAT 3') {
            await products.nth(i).locator('text= Add To Cart').click();
            break;
        }
    }


    await page.locator('[routerlink*="cart"]').click();
    await page.locator("div li").first().waitFor();
    const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
    expect(bool).toBeTruthy();

    await page.locator("text=checkout").click();
    await page.locator("[placeholder='Select Country']").pressSequentially('ind', { delay: 1000 });
    const dropdown = page.locator(".ta-results");
    await dropdown.waitFor();
    const optionButtons = dropdown.locator("button");
    const optionCount = await optionButtons.count();
    const optionTexts = await optionButtons.allTextContents();

    for (let i = 0; i < optionCount; i++) {
        if (optionTexts[i].trim() === "India") {
            await optionButtons.nth(i).click();
            break;
        }
    }


    await expect(page.locator('.user__name [type*="text"]').first()).toHaveText(username);
    const isSubmitButtonVisible = await page.locator(".action__submit").isVisible();
    expect(isSubmitButtonVisible).toBeTruthy();
    await page.keyboard.press('Escape');
    const backdrop = page.locator('.ta-backdrop');
    await backdrop.waitFor({ state: 'hidden', timeout: 5000 }).catch(() => { });
    await page.locator('.action__submit').click({ force: true });

    // await page.pause();
    // await page.locator('[routerlink="/dashboard/cart"]').click();
    await expect(page.locator('text=/Thankyou for the order\.?/i')).toBeVisible();
    const orderID = (await page.locator('.em-spacer-1 .ng-star-inserted').textContent()).replace(/\|/g, '').trim();
    console.log('Order ID:', orderID);

    await page.locator('button[routerlink*="myorders"]').click();
    const rows = page.locator('tbody tr');
    const rowCount = await rows.count();

    for (let i = 0; i < rowCount; i++) {
        const rowOrderID = (await rows.nth(i).locator('th').textContent()).trim();
        if (orderID.includes(rowOrderID)) {
            await rows.nth(i).locator('button').first().click();
            break;
        }
    }

    const orderDetails = await page.locator('.col-text').textContent();
    expect(orderDetails).toContain(orderID);





});