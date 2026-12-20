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

Proxy ini hanya ada di `npm run dev` dan `npm run preview`. Di produksi, tugasnya
diambil alih nginx (lihat bagian berikut).

## Deploy ke Railway

[Dockerfile](Dockerfile) mem-build aplikasi lalu menyajikannya dengan nginx
([nginx/default.conf.template](nginx/default.conf.template)). Buat tiga service dalam satu project.

1. **Database:** tambahkan MySQL dari Railway. Contoh di bawah memakai nama service `MySQL`.

2. **Backend** (repo `sharing-vision-be-tech-test`), dengan variable:

   ```
   RAILPACK_GO_BIN=api
   APP_PORT=8000
   DB_HOST=${{MySQL.MYSQLHOST}}
   DB_PORT=${{MySQL.MYSQLPORT}}
   DB_USER=${{MySQL.MYSQLUSER}}
   DB_PASSWORD=${{MySQL.MYSQLPASSWORD}}
   DB_NAME=${{MySQL.MYSQLDATABASE}}
   ```

   Jangan buat domain publik untuk service ini. API belum punya autentikasi, jadi biarkan
   hanya bisa diakses lewat jaringan private.

3. **Migrasi database**, sekali saja, dari komputer lokal di folder repo backend. Ambil host
   dan port publik dari tab Variables service MySQL (`MYSQL_PUBLIC_URL`):

   ```bash
   DB_HOST=<host publik> DB_PORT=<port publik> DB_USER=root \
   DB_PASSWORD=<password> DB_NAME=railway go run ./cmd/migrate
   ```

4. **Frontend** (repo ini), dengan variable:

   ```
   API_URL=http://<nama-service-backend>.railway.internal:8000
   ```

   Tanpa garis miring di akhir. `PORT` diisi otomatis oleh Railway. Setelah itu buat domain
   publik di Settings, Networking.

nginx menolak method `DELETE` di `/api/`, karena aplikasi tidak memakainya dan `DELETE`
menghapus artikel permanen.

Untuk mencoba image-nya di lokal (backend jalan di port 8000):

```bash
docker build -t article-fe .
docker run --rm -p 8081:8080 -e API_URL=http://host.docker.internal:8000 article-fe
```

Lalu buka http://localhost:8081.

## Script

| Perintah          | Keterangan                       |
|-------------------|----------------------------------|
| `npm run dev`     | Development server               |
| `npm run build`   | Cek tipe dan build ke `dist/`    |
| `npm run preview` | Menjalankan hasil build          |
| `npm run lint`    | ESLint                           |

