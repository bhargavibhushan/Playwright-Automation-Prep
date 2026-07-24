const { test, expect } = require('../fixtures');

test('add product to cart using fixture', async ({ loggedInPage, inventoryPage }) => {
  await inventoryPage.addProductToCart('sauce-labs-backpack');
  await expect(loggedInPage.locator('.shopping_cart_badge')).toHaveText('1');

});
test('screenshot demo', async ({ loginPage, page, inventoryPage }) => {
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');

  await page.screenshot({ path: 'screenshots/after-login.png', fullPage: true });

  await inventoryPage.addProductToCart('sauce-labs-backpack');

  await page.locator('.shopping_cart_badge').screenshot({ path: 'screenshots/cart-badge.png' });
});