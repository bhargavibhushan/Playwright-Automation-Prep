const { test, expect } = require('@playwright/test');
test('explore api response shape', async ({ request }) => {
  const response = await request.get('https://jsonplaceholder.typicode.com/users');
  const body = await response.json();

  console.log(JSON.stringify(body, null, 2));  // pretty-print the FULL response
});