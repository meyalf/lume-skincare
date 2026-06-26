# Setup — backend & integrasi

Yang berubah dari versi sebelumnya: sekarang ada backend asli di `/server`
(Express + SQLite), bukan cuma frontend yang berharap backend itu ada.

## 1. Install

```bash
npm install
```

Ini meng-install dependency frontend (React, Fuse.js) **dan** backend
(Express, better-sqlite3, midtrans-client, nodemailer, dll) sekaligus —
sengaja digabung dalam satu `package.json` biar setup-nya satu langkah.

## 2. Siapkan env

```bash
cp .env.example .env
cp server/.env.example server/.env
```

Isi `server/.env`:

- **Midtrans** — daftar di [dashboard.midtrans.com](https://dashboard.midtrans.com),
  ambil Server Key & Client Key dari menu *Settings → Access Keys* (pakai
  yang Sandbox dulu untuk testing). Isi keduanya di `server/.env`, dan
  Client Key-nya juga di `.env` (root) sebagai `VITE_MIDTRANS_CLIENT_KEY` —
  dipakai untuk load popup Snap di frontend.
- **SMTP** (email konfirmasi) — kalau belum punya, paling cepat pakai Gmail
  dengan [App Password](https://support.google.com/accounts/answer/185833),
  atau provider transactional email (Resend, Mailtrap untuk testing). Kalau
  dikosongkan, email akan di-log ke terminal saja — checkout tetap jalan,
  cuma gak benar-benar terkirim.
- **RajaOngkir** — opsional. Tanpa ini, ongkir pakai tabel perkiraan statis
  per wilayah (lihat `server/shipping.js`). Untuk ongkir real-time, daftar
  di [collaborator.komerce.id](https://collaborator.komerce.id/) dan isi
  `RAJAONGKIR_API_KEY` + `RAJAONGKIR_ORIGIN_ID`.

## 3. Jalankan

Dua proses, dua terminal:

```bash
npm run dev:server   # backend di :3001
npm run dev           # frontend di :5173
```

## 4. Webhook Midtrans (penting!)

Tanpa langkah ini, status pembayaran gak akan ke-update otomatis dan email
konfirmasi gak akan terkirim — `onSuccess` di frontend cuma menentukan
*redirect*, bukan status pesanan yang sebenarnya.

1. Saat development, expose backend kamu ke internet, misalnya pakai ngrok:
   ```bash
   ngrok http 3001
   ```
2. Di dashboard Midtrans → *Settings → Configuration*, isi **Payment
   Notification URL** dengan:
   ```
   https://xxxx.ngrok-free.app/api/midtrans-webhook
   ```
3. Saat deploy ke production, ganti URL ini ke domain backend asli kamu.

## 5. Database

SQLite file-nya otomatis dibuat di `server/lume.sqlite` saat backend
pertama kali jalan — gak perlu setup server database terpisah. Ini cukup
untuk toko skala kecil-menengah; kalau traffic-nya sudah besar atau kamu
butuh akses multi-server, migrasi ke Postgres (struktur tabel di
`server/db.js` gampang di-port) atau Supabase.

## 6. Voucher demo

Dua kode promo contoh ikut ter-seed otomatis ke database saat pertama
jalan: `LUME10` (diskon 10%) dan `WELCOME20K` (potongan Rp 20.000, minimum
belanja Rp 100.000). Kelola lewat tabel `vouchers` langsung, atau bikin
halaman admin kecil kalau perlu lebih praktis.

## 7. Analytics (opsional)

Isi `VITE_GA_MEASUREMENT_ID` dan/atau `VITE_CLARITY_PROJECT_ID` di `.env`
root kalau mau pasang Google Analytics 4 / Microsoft Clarity. Kosongkan
kalau belum perlu — gak akan ada script yang di-load.
