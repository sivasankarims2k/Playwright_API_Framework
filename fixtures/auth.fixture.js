import { test as base, expect } from '@playwright/test';

async function getToken(apiContext) {
  const response = await apiContext.post('https://restful-booker.herokuapp.com/auth', {
    data: {
      username: 'admin',
      password: 'password123'
    }
  });

  const responseBody = await response.json();
  return responseBody.token;
}

export const test = base.extend({
  token: [async ({ playwright }, use) => {
    const apiContext = await playwright.request.newContext();
    const token = await getToken(apiContext);
    await apiContext.dispose();
    await use(token);
  }, { scope: 'worker' }],

  authCookie: [async ({ token }, use) => {
    await use({
      Cookie: `token=${token}`
    });
  }, { scope: 'worker' }]
});

export { expect };
