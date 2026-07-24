const { test: setup } = require('@playwright/test');

const authFile = 'playwright/.auth/user.json';

setup('authenticate', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');

  // Wait for login to actually complete
  await page.waitForURL(/inventory/);

  // Save signed-in state to disk
  await page.context().storageState({ path: authFile });
});