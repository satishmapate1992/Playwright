const { expect } = require('@playwright/test');
const { POManager } = require('../PageObjects/POManager');
const { customtest, testDataForOrder } = require('../Utils/test-base');

for (const data of testDataForOrder) {
    customtest(`place order for ${data.productName}`, async ({ browser }) => {
        const context = await browser.newContext();
        try {
            const page = await context.newPage();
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
            await context.close();
        }
    });
}

