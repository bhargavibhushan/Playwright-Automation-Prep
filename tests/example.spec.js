// @ts-check  
import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});
//locators
test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});

//actions
test('sort products dropdown', async ({ page }) => {
  await page.goto('/'); 
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');

  await page.selectOption('.product_sort_container', 'lohi'); // Price low to high
  
  const firstPrice = await page.locator('.inventory_item_price').first().textContent();
  console.log('First item price after sort:', firstPrice);
});

//assertions
test('inventory page assertions practice', async ({ page }) => {
  await page.goto('/'); 
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');

  // Page-level
  await expect(page).toHaveURL(/inventory/);
  await expect(page).toHaveTitle('Swag Labs');

  // Element count
  await expect(page.locator('.inventory_item')).toHaveCount(6);

  // Visibility
  await expect(page.locator('.shopping_cart_link')).toBeVisible();

  // Text content
  await expect(page.locator('.title')).toHaveText('Products');

  // Attribute
 // await expect(page.locator('.shopping_cart_link')).toHaveAttribute('href', '#');
});