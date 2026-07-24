const { test, expect } = require('../fixtures');

/*const loginTestData = [
  { username: 'standard_user', password: 'secret_sauce', expectedResult: 'success' },
  { username: 'locked_out_user', password: 'secret_sauce', expectedResult: 'locked' },
  { username: 'wrong_user', password: 'wrong_pass', expectedResult: 'error' },
];*/
const loginTestData = require('../testdata/loginData.json');

for (const data of loginTestData) {
  test(`login test for ${data.username}`, async ({ loginPage, page }) => {
    await loginPage.goto();
    await loginPage.login(data.username, data.password);

    if (data.expectedResult === 'success') {
      await expect(page).toHaveURL(/inventory/);
    } else if (data.expectedResult === 'locked') {
      const error = await loginPage.getErrorMessage();
      expect(error).toContain('locked out');
    } else {
      const error = await loginPage.getErrorMessage();
      expect(error).toContain('do not match');
    }
  });
}
test('debugging example', async ({ loginPage, page }) => {
  await loginPage.goto();
  await page.pause();   // execution stops here
  await loginPage.login('standard_user', 'secret_sauce');
});