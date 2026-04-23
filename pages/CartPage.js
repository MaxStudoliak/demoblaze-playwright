class CartPage {
    constructor(page) {
        this.page = page;
        this.cartLink = page.locator('#cartur');
        this.cartItems = page.locator('.success');
        this.placeOrderButton = page.locator('button:has-text("Place Order")');
        this.nameInput = page.locator('#name');
        this.cardInput = page.locator('#card');
        this.purchaseButton = page.locator('button:has-text("Purchase")');
        this.successMessage = page.locator('h2:has-text("Thank you")');
    }

    async openCart() {
        await this.cartLink.click();
        await this.page.waitForTimeout(1000);
    }

    async placeOrder(name, card) {
        await this.placeOrderButton.click();
        await this.nameInput.fill(name);
        await this.cardInput.fill(card);
        await this.purchaseButton.click();
    }
}

module.exports = { CartPage };