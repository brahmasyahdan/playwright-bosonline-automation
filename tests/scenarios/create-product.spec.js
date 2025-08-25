import { test, expect } from '@playwright/test';
import { completeOnboarding, login, loginFailed } from '../steps/login.steps';
import {createProducts} from '../steps/create-products.steps';

test.describe('Create Product', () => {
  test('Create Product Success', async ({ page }) => {
    // Memanggil langkah login dari file steps
    await login(page);
    
    // Melakukan assertion untuk memverifikasi URL
    await expect(page).toHaveURL(/dashboard/);

    await completeOnboarding(page);

     // // Assertion terakhir untuk memverifikasi keberhasilan
    await expect(page.locator('h4:has-text("Selamat datang kembali, Kak 👋")')).toBeVisible();

    await createProducts(page);
  });
});