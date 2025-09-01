# Proyek Otomatisasi Pengujian Playwright untuk BOS Online

Proyek ini berisi serangkaian pengujian otomatis untuk aplikasi web BOS Online menggunakan Playwright.

## Prasyarat

Pastikan Anda telah menginstal [Node.js](https://nodejs.org/) (disarankan versi LTS terbaru) di sistem Anda.

## Instalasi

1.  **Clone repository ini:**
    ```bash
    git clone https://github.com/brahmasyahdan/playwright-bosonline-automation.git
    cd playwright-bosonline-automation
    ```

2.  **Instal dependensi proyek:**
    Gunakan npm (Node Package Manager) untuk menginstal semua dependensi yang diperlukan.
    ```bash
    npm install
    ```

3.  **Instal browser Playwright:**
    Perintah ini akan mengunduh browser yang diperlukan oleh Playwright (Chromium, Firefox, WebKit).
    ```bash
    npx playwright install
    ```

## Konfigurasi

Pengujian ini memerlukan kredensial login yang disimpan dalam file environment.

1.  **Buat file `test.env`:**
    Salin file `test.env.example` (jika ada) atau buat file baru bernama `test.env` di root direktori proyek.

2.  **Isi file `test.env`:**
    Buka file `test.env` dan masukkan kredensial Anda.

    ```
    USERNAME="emailanda@contoh.com"
    PASSWORD="passwordanda"
    INVALIDUSERNAME="email_salah@contoh.com"
    INVALIDPASSWORD="password_salah"
    ```

    **Penting:** Jangan pernah memasukkan file `test.env` ke dalam sistem kontrol versi seperti Git. File ini sudah ditambahkan ke `.gitignore`.

## Menjalankan Pengujian

Anda dapat menjalankan pengujian dengan beberapa cara:

1.  **Menjalankan semua pengujian (headless):**
    ```bash
    npx playwright test
    ```

2.  **Menjalankan pengujian dalam mode headed (terlihat browsernya):**
    ```bash
    npx playwright test --headed
    ```

3.  **Menjalankan pengujian pada browser tertentu:**
    ```bash
    # Hanya di Chromium
    npx playwright test --project=chromium

    # Hanya di Firefox
    npx playwright test --project=firefox
    ```

4.  **Menjalankan pengujian dengan UI Mode Playwright:**
    Mode ini sangat interaktif dan bagus untuk debugging.
    ```bash
    npx playwright test --ui
    ```

## Melihat Laporan Hasil Pengujian

Setelah pengujian selesai dijalankan, laporan HTML akan dibuat secara otomatis. Anda bisa melihatnya dengan perintah:

```bash
npx playwright show-report
```

Perintah ini akan membuka laporan di browser default Anda.
