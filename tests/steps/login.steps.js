import { expect } from '@playwright/test';

// Fungsi untuk melakukan login
export async function login(page) {
  // Ambil username dan password langsung dari variabel lingkungan
  const username = process.env.VALIDUSERNAME;
  const password = process.env.VALIDPASSWORD;

  // Pastikan variabel lingkungan ada, untuk menghindari kesalahan
  if (!username || !password) {
    throw new Error('Kredensial login tidak ditemukan. Pastikan file test.env sudah disiapkan.');
  }

  await page.goto('/');
  await expect(page.locator('h4:has-text("Platform Jualan Online Masa Kini")')).toBeVisible();
  await expect(page.locator('h6:has-text("Login")')).toBeVisible();
  
  await page.locator('input[name="email"]').fill(username);
  await page.locator('input[name="password"]').fill(password);
  await page.locator('button:has-text("Login")').click();
}

export async function loginFailed(page) {
    const invalidUsername=process.env.INVALIDUSERNAME;
    const invalidPassword=process.env.INVALIDPASSWORD;
    const errorMessage=page.getByText('Password or email is incorrect')

    await page.goto('/');
    await page.locator('input[name="email"]').fill(invalidUsername);
    await page.locator('input[name="password"]').fill(invalidPassword);
    await page.locator('button:has-text("Login")').click();
    await expect(errorMessage).toBeVisible();

    // await expect(page.locator('div.MuiAlert-message:has-text("Password or email is incorrect")')).toBeVisible();
}

// Fungsi opsional untuk melewati onboarding (jika itu adalah langkah terpisah)
export async function completeOnboarding(page) {
  await page.locator('span:has-text("Data Toko")').first().click();
  await page.getByRole('button', { name: 'Lewati' }).click();
  await page.getByRole('button', { name: 'Simpan Data' }).click();
  await page.getByRole('button', { name: 'Lewati' }).click();
}