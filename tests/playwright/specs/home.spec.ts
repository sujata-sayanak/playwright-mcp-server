import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test.describe('Home page', () => {
  test('should load and show navigation and banner', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
    expect(await home.isBannerVisible()).toBeTruthy();
    expect(await home.navContains('Employee List')).toBeTruthy();
    expect(await home.navContains('Register')).toBeTruthy();
  });
});
