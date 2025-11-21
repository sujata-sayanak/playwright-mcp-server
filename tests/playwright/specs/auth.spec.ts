import { test, expect } from '@playwright/test';
import { RegisterPage } from '../pages/RegisterPage';

test.describe('Auth', () => {
  test('should open register page and validate form presence', async ({ page }) => {
    const register = new RegisterPage(page);
    await register.goto();
    await expect(page.locator('input[name="UserName"]')).toBeVisible();
    await expect(page.locator('input[name="Password"]')).toBeVisible();
    await expect(page.locator('input[name="Email"]')).toBeVisible();
  });
});
