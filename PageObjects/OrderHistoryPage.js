class OrderHistoryPage {

    constructor(page) {
        this.page = page;
        this.orderHistoryLink = page.locator("button[routerlink*='myorders']");
        this.ordersTable = page.locator("tbody");
        this.rows = page.locator("tbody tr");
        this.orderIdDetails = page.locator(".col-text");
    }

    async navigateToOrderHistory(orderId) {

        await this.orderHistoryLink.click();
        await this.ordersTable.waitFor();
        for (let i = 0; i < await this.rows.count(); ++i) {
            const rowOrderId = await this.rows.nth(i).locator("th").textContent();
            if (orderId.includes(rowOrderId)) {
                await this.rows.nth(i).locator("button").first().click();
                break;
            }
        }

    }

    async getOrderId() {
        return await this.orderIdDetails.textContent();
    }

}

module.exports = { OrderHistoryPage };