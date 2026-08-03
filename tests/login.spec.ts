import { test, expect } from '@playwright/test';

test.describe('Host app login', () => {
  test('shows login form and navigates to catalog after valid login', async ({ page }) => {
    await page.goto('/login');

    await expect(page.getByLabel('Username')).toBeVisible();
    await expect(page.getByLabel('Password')).toBeVisible();

    await page.fill('input[formcontrolname="username"]', 'testuser');
    await page.fill('input[formcontrolname="password"]', 'password');
    await page.click('button[type="submit"]');

    await expect(page).toHaveURL(/\/catalog$/);
    await expect(page.locator('#remote-catalog-host')).toBeVisible();
  });

  test('shows validation error for missing credentials', async ({ page }) => {
    await page.goto('/login');

    await page.click('button[type="submit"]');
    await expect(page.locator('.error')).toContainText('Please enter both username and password.');
  });
});
