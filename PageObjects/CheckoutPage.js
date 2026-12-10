const { test, expect } = require('@playwright/test');

class CheckoutPage {
    constructor(page) {
        this.page = page;
        this.checkoutButton = page.locator("text=checkout");
        this.countrySelector = page.locator("[placeholder='Select Country']");
        this.countrydropdown = page.locator(".ta-results");
        this.placeOrderButton = page.locator('.action__submit');
        this.emailIdLocator = this.page.locator('.user__name [type*="text"]').first();
        this.orderConfimationText = this.page.locator('.hero-primary');
        this.orderIdLocator = this.page.locator('.em-spacer-1 .ng-star-inserted');
    }

    async searchCountryAndSelect(countryCode, countryName, username) {
        await this.checkoutButton.click();
        await this.verifyEmailID(username);
        await this.countrySelector.pressSequentially(countryCode, { delay: 1000 });
        await this.countrydropdown.waitFor();
        await this.page.getByRole('button', { name: countryName }).nth(1).click();

    }

    async verifyEmailID(username) {

        await expect(this.emailIdLocator).toHaveText(username);
    }


    async submitAndGetOrderId() {
        await this.placeOrderButton.click({ force: true });
        await this.page.waitForLoadState('networkidle');
        await expect(this.orderConfimationText).toHaveText("Thankyou for the order.");
        return await this.page.locator('.em-spacer-1 .ng-star-inserted').textContent();
    }
};
module.exports = { CheckoutPage };
