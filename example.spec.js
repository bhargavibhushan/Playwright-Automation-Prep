const { test, expect } = require('@playwright/test');
test('each test gets a fresh context', async ({ page, context }) => {
  await page.goto('https://www.saucedemo.com');
  
  // Check that no cookies exist at the start of this test
  const cookies = await context.cookies();
  console.log('Cookies at test start:', cookies.length);
  
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');
  
  const cookiesAfterLogin = await context.cookies();
  console.log('Cookies after login:', cookiesAfterLogin.length);
});

test('sort products dropdown', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');

  await page.selectOption('.product_sort_container', 'lohi'); // Price low to high
  
  const firstPrice = await page.locator('.inventory_item_price').first().textContent();
  console.log('First item price after sort:', firstPrice);
});