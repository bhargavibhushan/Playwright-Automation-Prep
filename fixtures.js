const base = require('@playwright/test');
const { LoginPage } = require('./pages/loginPage');
const { InventoryPage } = require('./pages/inventoryPage');

exports.test = base.test.extend({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },

  inventoryPage: async ({ page }, use) => {
    const inventoryPage = new InventoryPage(page);
    await use(inventoryPage);
  },

  // A fixture that logs in automatically before the test runs
  loggedInPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await use(page); // test receives an already-logged-in page
  },
});

exports.expect = base.expect;