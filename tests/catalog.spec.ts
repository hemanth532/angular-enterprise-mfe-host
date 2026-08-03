import { test, expect } from '@playwright/test';

test.describe('Host app catalog page', () => {
  test('displays remote catalog container after login', async ({ page }) => {
    await page.goto('/login');

    await page.fill('input[formcontrolname="username"]', 'testuser');
    await page.fill('input[formcontrolname="password"]', 'password');
    await page.click('button[type="submit"]');

    await expect(page).toHaveURL(/\/catalog$/);
    const remoteHost = page.locator('#remote-catalog-host');
    await expect(remoteHost).toBeVisible();
    await expect(page.locator('text=Loading remote catalog...')).toBeHidden({ timeout: 20000 });
  });
});
