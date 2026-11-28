## PanganBalik API
PanganBalik adalah aplikasi berbasis web yang bertujuan menghubungkan UMKM makanan dengan pelanggan melalui penawaran makanan berlebih yang masih layak dikonsumsi dengan harga lebih terjangkau.
PanganBalik dirancang untuk dapat digunakan oleh UMKM dan pelanggan dari berbagai daerah di Indonesia. Pengembangan awal proyek ini berfokus pada UMKM makanan di sekitar Sawojajar, Malang, sebagai langkah awal sebelum dikembangkan ke wilayah yang lebih luas.

## Tujuan Proyek
1. Membantu UMKM menawarkan makanan berlebih yang masih layak dikonsumsi.
2. Memberikan pilihan makanan dengan harga lebih terjangkau kepada pelanggan.
3. Memudahkan pelanggan memesan makanan dari UMKM.
4. Mengembangkan platform yang dapat menghubungkan UMKM dan pelanggan dari berbagai daerah di Indonesia.

## Teknologi yang Digunakan
NestJS, TypeScript, TypeORM, PostgreSQL, Supabase, Swagger, class-validator

## Fitur Utama
1. Manajemen Merchant
- Menambahkan data UMKM.
- Melihat daftar dan detail UMKM.
- Mengubah data UMKM.
- Menghapus data UMKM.

2. Manajemen Food
- Menambahkan makanan.
- Melihat daftar dan detail makanan.
- Mengubah data makanan.
- Menghapus data makanan.

3. Manajemen Reservation
- Membuat pemesanan makanan.
- Melihat daftar dan detail pemesanan.
- Mengubah status pemesanan.
- Menghapus pemesanan.

4. Validasi dan Pengelolaan Stok
- Memvalidasi data yang dikirim.
- Menghitung total harga berdasarkan harga diskon.
- Mengurangi stok secara otomatis setelah pemesanan berhasil.
- Menolak pemesanan jika stok tidak mencukupi.

## Struktur Database
PanganBalik memiliki tiga tabel utama:
- merchants: menyimpan data UMKM.
- foods: menyimpan data makanan yang ditawarkan.
- reservations: menyimpan data pemesanan pelanggan.

## Relasi database:
- Satu merchant dapat memiliki banyak foods.
- Satu food dapat memiliki banyak reservations.

## Project Setup
1. Clone Repository
```bash
git clone https://github.com/hayfazz9/PanganBalik-api.git
cd PanganBalik-api
```
2. Install Dependencies
```bash 
npm install
```
3. Konfigurasi Environment
Buat file .env di folder utama project, kemudian isi dengan connection string database Supabase:
```env
DATABASE_URL="URL_DATABASE_SUPABASE_PRIBADI"
```
4. Menjalankan Project
Jalankan backend dalam mode development:
```bash
npm run start:dev
```
Setelah server berjalan, dokumentasi API dapat diakses melalui Swagger.

## Dokumentasi API
1. Merchant
| Method | Endpoint | Keterangan |
|---|---|---|
| GET | `/merchants` | Menampilkan semua merchant |
| GET | `/merchants/:id` | Menampilkan detail merchant |
| POST | `/merchants` | Menambahkan merchant |
| PATCH | `/merchants/:id` | Mengubah data merchant |
| DELETE | `/merchants/:id` | Menghapus merchant |
## 2. Food
| Method | Endpoint | Keterangan |
|---|---|---|
| GET | `/foods` | Menampilkan semua makanan |
| GET | `/foods/:id` | Menampilkan detail makanan |
| POST | `/foods` | Menambahkan makanan |
| PATCH | `/foods/:id` | Mengubah data makanan |
| DELETE | `/foods/:id` | Menghapus makanan |
## 3. Reservation
| Method | Endpoint | Keterangan |
|---|---|---|
| GET | `/reservations` | Menampilkan semua pemesanan |
| GET | `/reservations/:id` | Menampilkan detail pemesanan |
| POST | `/reservations` | Membuat pemesanan |
| PATCH | `/reservations/:id` | Mengubah status pemesanan |
| DELETE | `/reservations/:id` | Menghapus pemesanan |

## Status Reservation
Pemesanan memiliki empat status:
- pending: pemesanan baru dibuat.
- confirmed: pemesanan dikonfirmasi.
- picked_up: makanan telah diambil.
- cancelled: pemesanan dibatalkan.

## Pengujian API
Pengujian endpoint dilakukan menggunakan Swagger melalui alamat:
http://localhost:3000/api
Pengujian mencakup proses CRUD pada data merchant, food, dan reservation, serta pengujian validasi dan ketersediaan stok makanan.

## Informasi Proyek
- Nama Proyek: PanganBalik API
- Framework: NestJS
- Bahasa Pemrograman: TypeScript
- ORM: TypeORM
- Database: PostgreSQL (Supabase)
- API Documentation: Swagger
