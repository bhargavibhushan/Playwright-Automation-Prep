const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/loginPage');

test('login with valid credentials using POM', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');

  await expect(page).toHaveURL(/inventory/);
});

test('login with invalid credentials shows error using POM', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('wrong_user', 'wrong_pass');

  const error = await loginPage.getErrorMessage();
  expect(error).toContain('Username and password do not match');
});