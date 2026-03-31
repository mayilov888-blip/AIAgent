const { test, expect } = require('@playwright/test');

const BASE_URL = 'https://rahulshettyacademy.com/loginpagePractise/';

test.describe('Rahul Shetty Academy shop workflow', () => {
  test('login and add iPhone X to cart', async ({ page }) => {
    await page.goto(BASE_URL);

    // Login page inputs and user type selection
    await page.locator('#username').fill('rahulshettyacademy');
    await page.locator('#password').fill('Learning@830$3mK2');
    await page.locator('input[value="user"]').check();

    // Terms checkbox and sign in
    await page.locator('#terms').check();
    await page.locator('#signInBtn').click();

    // Wait to be redirected to shop page
    await expect(page).toHaveURL(/.*\/shop/);

    // Add iPhone X to cart
    const productCard = page.locator('.card').filter({ hasText: 'iphone X' });
    await expect(productCard).toBeVisible();
    await productCard.locator('text=Add').click();

    // Verify cart badge count updates to 1
    await expect(page.locator('a:has-text("Checkout")')).toBeVisible();
    await expect(page.locator('a:has-text("Checkout") span.badge')).toHaveText('1');

    // Navigate to checkout and verify item present
    await page.locator('a:has-text("Checkout")').click();
    await expect(page).toHaveURL(/.*\/cart/);
    await expect(page.locator('h4:has-text("iphone X")')).toBeVisible();
    // Take screenshot of cart page
    await page.screenshot({ path: 'cart-screenshot.png', fullPage: true });
    // STOP: keep browser open for manual inspection
    await page.pause();
  });
});