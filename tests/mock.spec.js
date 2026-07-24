const { test, expect } = require('@playwright/test');

test('mock a real API call', async ({ page }) => {
  await page.route('**/users*', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([
        { id: 1, name: 'MOCKED USER' }
      ]),
    });
  });

  await page.goto('https://jsonplaceholder.typicode.com/users');
  
  const content = await page.textContent('body');
  expect(content).toContain('MOCKED USER');
});