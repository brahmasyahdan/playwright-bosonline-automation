import { test, expect } from '@playwright/test';
import { login, loginFailed } from '../steps/login.steps';

test.describe('Create Product', () => {
  test('Create Product Success', async ({ page }) => {
    // Memanggil langkah login dari file steps
    await login(page);

    await loginFailed(page);
    
    // Melakukan assertion untuk memverifikasi URL
    // await expect(page).toHaveURL(/dashboard/);

    // // Assertion terakhir untuk memverifikasi keberhasilan
    // await expect(page.locator('h4:has-text("Selamat datang kembali, Kak 👋")')).toBeVisible();
  });
});