import { expect } from '@playwright/test';

// Fungsi create product

export async function createProducts(page) {

    await page.getByRole('button', { name: 'Daftar Produk' }).click();
    // await page.getByText('Daftar Produk').click();
    await page.getByRole('button', { name: 'create' }).click();

    await page.goto('/product/create/');
    await expect(page.locator('h4:has-text("Buat Produk Baru")')).toBeVisible();
}