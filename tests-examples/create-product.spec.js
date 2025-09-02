// import { test, expect } from '@playwright/test';

// // user already login
// test.describe('Ceate Product',() => {
//     test('Login Page Success', async ({ page }) => {
//         await page.goto('/');

//         // Menggunakan variabel dari file test.env
//         const username = process.env.USERNAME;
//         const password = process.env.PASSWORD;

//         // Menggunakan locator yang lebih andal (bukan css class dinamis)
//         await expect(page.locator('h4:has-text("Platform Jualan Online Masa Kini")')).toBeVisible();
//         await expect(page.locator('h6:has-text("Login")')).toBeVisible();

//         // Mengisi form menggunakan variabel
//         await page.locator('input[name="email"]').fill(username);
//         await page.locator('input[name="password"]').fill(password);
//         await page.locator('button:has-text("Login")').click();
        
//         // Assertion URL
//         await expect(page).toHaveURL(/dashboard/);

//         // Locator Anda di sini sudah andal
//         await page.locator('span:has-text("Data Toko")').first().click();
//         await page.getByRole('button', { name: 'Lewati' }).click();
//         await page.getByRole('button', { name: 'Simpan Data' }).click();
//         await page.getByRole('button', { name: 'Lewati' }).click();
//         await expect(page.locator('h4:has-text("Selamat datang kembali, Kak 👋")')).toBeVisible();
//         await page.getByRole('button', { name: 'Daftar Produk' }).click();
//         await page.getByRole('button', { name: 'create' }).click();
//     });
// });
