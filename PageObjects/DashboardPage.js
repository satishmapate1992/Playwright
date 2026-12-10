class DashboardPage {

    constructor(page) {
        this.page = page;
        this.products = page.locator('.card-body');
        this.productTitles = this.products.locator('b');
        this.CartButton = this.page.locator('[routerlink*="cart"]');
        
    }

    async searchProductAndAddToCart(productName) {
        await this.products.filter({ hasText: productName })
            .getByRole('button', { name: ' Add To Cart' }).click();
    }

    async navigateToCartPage(productName) {
        await this.CartButton.click();
        this.productLocator = this.page.locator(`h3:has-text('${productName}')`);
        console.log('Product locator:', await this.productLocator.textContent());
        const bool = await this.productLocator.isVisible();
        return bool;
    }
}
module.exports = { DashboardPage };