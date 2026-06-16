# Panduan Setup — AHP Pairwise Video Modul (Kirim ke Google Sheets)

Paket ini berisi:
- `index.html` — halaman survei AHP untuk 5 dimensi kualitas video modul pembelajaran (C, T, S, I, A)
- `apps_script_code.gs` — kode penerima data, ditempel ke Google Apps Script

## 1. Buat Google Sheet baru

1. Buka https://sheets.google.com → buat spreadsheet baru, beri nama misalnya **"AHP Video Modul Responses"**.
2. Di baris pertama (header), isi kolom berikut secara berurutan:

```
Timestamp | Nama | Jabatan | Tanggal | C | T | S | I | A | Lambda Max | CI | CR | Status | Matrix JSON
```

(Catatan: kode `apps_script_code.gs` saat ini menulis 7 kolom bobot W1–W7 karena dibuat untuk 5 kolom generik — kolom F sampai L otomatis mengikuti urutan `weights[0]` s.d. `weights[4]`, jadi cukup beri label C, T, S, I, A pada 5 kolom tersebut sesuai urutan dimensi di `index.html`.)

## 2. Tambahkan Apps Script ke Sheet ini

1. Di Google Sheet tadi, klik menu **Extensions / Ekstensi → Apps Script**.
2. Hapus kode default, salin-tempel seluruh isi `apps_script_code.gs`.
3. Klik **Save**, beri nama project misalnya "AHP Video Modul Receiver".

## 3. Deploy sebagai Web App

1. **Deploy → New deployment** → ikon gear → **Web app**.
2. **Execute as**: Me. **Who has access**: **Anyone**.
3. **Deploy** → otorisasi akses → salin **Web app URL** (`https://script.google.com/macros/s/.../exec`).

## 4. Tempel URL ke index.html

Buka `index.html`, cari baris:

```js
const SHEET_WEBHOOK_URL = 'PASTE_URL_WEB_APP_ANDA_DISINI';
```

Ganti dengan URL hasil deploy Anda.

## 5. Deploy ke Vercel

Sama seperti versi sebelumnya — upload `index.html` ke repo GitHub (atau drag-drop langsung di Vercel), pastikan nama filenya tetap `index.html` agar domain utama langsung menyajikan halaman ini.

## Catatan dimensi

| Kode | Kategori | Fokus Penilaian |
|---|---|---|
| C | Kejelasan Informasi dan Isi Konten | Menilai apakah tujuan, bahasa, instruksi, dan penjelasan dalam video modul mudah dipahami. |
| T | Kelengkapan Teknis | Menilai apakah langkah teknis, software, konfigurasi, kode, data, dan prosedur praktik dijelaskan dengan lengkap. |
| S | Struktur Modul | Menilai apakah pembagian video, urutan materi, durasi, dan alur antar modul sudah tersusun dengan baik. |
| I | Dukungan Praktik Mandiri | Menilai apakah video modul membantu pengguna untuk mengikuti praktik, mengulang langkah, dan belajar secara mandiri. |
| A | Aksesibilitas dan Kualitas Teknis Penyajian | Menilai apakah video mudah diakses, nyaman ditonton, suara jelas, tampilan layar terbaca, dan dapat dipahami oleh pengguna dengan latar belakang berbeda. |

Total 10 perbandingan berpasangan (5 dimensi: C(5,2) = 10).
