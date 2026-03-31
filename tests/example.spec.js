const { test, expect } = require('@playwright/test');

test('basic page test', async ({ page }) => {
  await page.goto('https://www.example.com');
  await expect(page).toHaveTitle(/Example Domain/);
});
