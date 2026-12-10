const { test, expect } = require('@playwright/test');
const { POManager } = require('../PageObjects/POManager');

const testData = JSON.parse(JSON.stringify(require('../Utils/TestData.json')));

for (const data of testData) {
    test(`End to end test for ${data.productName}`, async ({ page }) => {

        try {
            const poManager = new POManager(page);

            await poManager.getLoginPage().navigate();
            await poManager.getLoginPage().validLogin(data.username, data.password);

            await poManager.getDashboardPage().searchProductAndAddToCart(data.productName);
            const isProductVisible = await poManager.getDashboardPage().navigateToCartPage(data.productName);
            expect(isProductVisible).toBeTruthy();

            const checkoutPage = await poManager.getCheckoutPage();
            await checkoutPage.searchCountryAndSelect("ind", "India", data.username);
            const orderId = await checkoutPage.submitAndGetOrderId();

            const orderHistoryPage = await poManager.getOrderHistoryPage();
            await orderHistoryPage.navigateToOrderHistory(orderId);
            const orderIdFromHistory = await orderHistoryPage.getOrderId();
            console.log('Order ID from history:', orderIdFromHistory);
            console.log('Order ID from checkout:', orderId);

            expect(orderId.includes(orderIdFromHistory)).toBeTruthy();
        } finally {
            await page.close();
        }

    })
};



