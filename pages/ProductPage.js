class ProductPage {
    constructor(page) {
        this.page = page;
        this.firstProduct = page.locator('.card-title a').first();
        this.addToCartButton = page.locator('a:has-text("Add to cart")');
    }

    async openFirstProduct() {
        await this.firstProduct.click();
        await this.page.waitForTimeout(1000);
    }

    async addToCart() {
        await this.addToCartButton.click();
        await this.page.waitForTimeout(1000);
    }
}

module.exports = { ProductPage };