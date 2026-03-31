const { test, expect } = require('@playwright/test');

test('search iphone 11 on google and click first link', async ({ page }) => {
  // Go to Google
  await page.goto('https://www.google.com/');

  // Accept cookies if prompted (Google might show a consent dialog)
  try {
    await page.click('text=Accept all', { timeout: 5000 });
  } catch (e) {
    // If no consent dialog, continue
  }

  // Type "iphone 11" into the search box
  await page.fill('textarea[name="q"]', 'iphone 11');

  // Press Enter to search
  await page.press('textarea[name="q"]', 'Enter');

  // Wait for search results to load
  await page.waitForSelector('h3', { timeout: 10000 });

  // Click on the first search result link
  await page.click('h3 a', { timeout: 5000 });

  // Wait for navigation
  await page.waitForLoadState('networkidle');
});