# Sharing Vision Frontend Technical Test

React, TypeScript, Vite, Tailwind CSS, Zustand, Axios, dan React Router.

## Kebutuhan

- Node.js 22.22 atau lebih baru
- Backend dari repo `sharing-vision-be-tech-test`, jalan di `http://localhost:8000`

## Menjalankan

1. Jalankan database dan API sesuai README repo backend.

2. Install dependency:

   ```bash
   npm install
   ```

3. Jalankan aplikasi:

   ```bash
   npm run dev
   ```

   Buka http://localhost:3000.

## Koneksi ke API

Request ke `/api/*` diteruskan oleh proxy Vite ke backend, jadi backend tidak perlu CORS.
Kalau API jalan di alamat lain, salin `.env.example` menjadi `.env` lalu ubah `API_PROXY_TARGET`.

Proxy ini hanya ada di `npm run dev` dan `npm run preview`. Hosting hasil build perlu
reverse proxy yang sama.

## Script

| Perintah          | Keterangan                       |
|-------------------|----------------------------------|
| `npm run dev`     | Development server               |
| `npm run build`   | Cek tipe dan build ke `dist/`    |
| `npm run preview` | Menjalankan hasil build          |
| `npm run lint`    | ESLint                           |

