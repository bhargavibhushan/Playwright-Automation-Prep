const { test, expect } = require('@playwright/test');
test('practice api test', async ({ request }) => {
  const response = await request.get('https://jsonplaceholder.typicode.com/users');
  expect(response.status()).toBe(200);

  const body = await response.json();
  console.log('Total users:', body.length);
  expect(body.length).toBeGreaterThan(0);
});