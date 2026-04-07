const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const { safeAction } = require('../utils/helper');
const data = require('../data/loginData.json');

test.describe('Login Tests', () => {

  data.tests.forEach(({ username, password, expected }) => {

    test(`Login - ${expected}`, async ({ page }) => {

      const login = new LoginPage(page);

      await safeAction(() => login.navigate(), 'Navigate', page);
      await safeAction(() => login.login(username, password), 'Login', page);

      if (expected === 'success') {
        await expect(page).toHaveURL(/logged-in-successfully/);
      } else {
        await expect(login.errorMsg).toBeVisible();
      }

    });

  });

});

test.afterEach(async ({ page }, testInfo) => {
  if (testInfo.status !== testInfo.expectedStatus) {
    await page.screenshot({
      path: `screenshots/${testInfo.title}.png`
    });
  }
});