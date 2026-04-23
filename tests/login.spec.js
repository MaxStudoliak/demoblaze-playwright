const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

test.describe('Login tests', () => {

    test('Логін з валідними даними', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login('max_stdlk6', '7737');
        await page.waitForTimeout(1500);
        await expect(loginPage.logoutButton).toBeVisible();
    });

    test('Логін з порожніми полями', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.loginButton.click();
        await page.locator('button:has-text("Log in")').click();
        await page.waitForTimeout(1000);
        // Очікуємо alert про порожні поля
        page.on('dialog', dialog => {
            expect(dialog.message()).toContain('fill');
            dialog.accept();
        });
    });

});