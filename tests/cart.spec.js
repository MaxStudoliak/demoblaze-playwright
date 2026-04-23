const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { ProductPage } = require('../pages/ProductPage');
const { CartPage } = require('../pages/CartPage');

test.describe('Cart tests', () => {

    test('Додавання товару в кошик', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const productPage = new ProductPage(page);
        const cartPage = new CartPage(page);

        await loginPage.goto();
        await loginPage.login('max_stdlk6', '7737');
        await page.waitForTimeout(1500);

        await productPage.openFirstProduct();

        page.on('dialog', dialog => dialog.accept());
        await productPage.addToCart();

        await cartPage.openCart();
        await expect(cartPage.cartItems.first()).toBeVisible();
    });

    test('Оформлення замовлення', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const productPage = new ProductPage(page);
        const cartPage = new CartPage(page);

        await loginPage.goto();
        await loginPage.login('max_stdlk6', '7737');
        await page.waitForTimeout(1500);

        await productPage.openFirstProduct();
        page.on('dialog', dialog => dialog.accept());
        await productPage.addToCart();

        await cartPage.openCart();
        await cartPage.placeOrder('Maksym', '1234567890');
        await page.waitForTimeout(1000);

        await expect(cartPage.successMessage).toBeVisible();
    });

});