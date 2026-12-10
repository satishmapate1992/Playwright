const { test, expect, request } = require('@playwright/test');
const { APIUtils } = require('../Utils/APIUtils');

let response;

const payload = {
    userEmail: 'satishteli2000@gmail.com', 
    userPassword: 'Satish@1992'
};

const orderPayLoad = {
    orders: [{
        country: 'Cuba',
        productOrderedId: '6960ea76c941646b7a8b3dd5'
    }]
};

test.beforeAll(async () => {
    const apiContext = await request.newContext();
    const utils = new APIUtils(apiContext, payload);
    response = await utils.createOrder(orderPayLoad);

});

test('End to end test', async ({ page }) => {

    page.addInitScript(value => {
        window.localStorage.setItem('token', value);
    }, response.token);

    await page.goto('https://rahulshettyacademy.com/client');
    await page.locator('button[routerlink*="myorders"]').click();
    await page.locator('tbody').waitFor();
    const rows = page.locator('tbody tr');

    for (let i = 0; i < await rows.count(); i++) {
        const rowOrderID = (await rows.nth(i).locator('th').textContent()).trim();
        if (response.orderId.includes(rowOrderID)) {
            await rows.nth(i).locator('button').first().click();
            break;
        }
    }

    const orderDetails = await page.locator('.col-text').textContent();
    expect(orderDetails).toContain(response.orderId);
});

