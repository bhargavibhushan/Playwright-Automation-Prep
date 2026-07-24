const { test, expect } = require('@playwright/test');
const { defineConfig, devices } = require('@playwright/test');

test('already logged in - go straight to inventory', async ({ page }) => {
  await page.goto('/inventory.html');  // no login step needed!
  await expect(page.locator('.title')).toHaveText('Products');
});

test('add to cart without logging in manually', async ({ page }) => {
  await page.goto('/inventory.html');
  await page.locator('#add-to-cart-sauce-labs-backpack').click();
  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
});