const { test, expect } = require('@playwright/test');
const { getToken } = require('../api/authAPI');

test('API + UI', async ({ page }) => {

  const token = await getToken();

  await page.goto('/practice-test-login/');

  await page.evaluate(t => {
    localStorage.setItem('token', t);
  }, token);

  await page.reload();

  await expect(page).toBeVisible();
});