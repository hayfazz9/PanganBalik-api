PanganBalik API
PanganBalik adalah aplikasi berbasis web yang bertujuan menghubungkan UMKM makanan dengan pelanggan melalui penawaran makanan berlebih yang masih layak dikonsumsi dengan harga lebih terjangkau.
PanganBalik dirancang untuk dapat digunakan oleh UMKM dan pelanggan dari berbagai daerah di Indonesia. Pengembangan awal proyek ini berfokus pada UMKM makanan di sekitar Sawojajar, Malang, sebagai langkah awal sebelum dikembangkan ke wilayah yang lebih luas.

Tujuan Proyek
1. Membantu UMKM menawarkan makanan berlebih yang masih layak dikonsumsi.
2. Memberikan pilihan makanan dengan harga lebih terjangkau kepada pelanggan.
3. Memudahkan pelanggan memesan makanan dari UMKM.
4. Mengembangkan platform yang dapat menghubungkan UMKM dan pelanggan dari berbagai daerah di Indonesia.

Teknologi yang Digunakan
NestJS, TypeScript, TypeORM, PostgreSQL, Supabase, Swagger, class-validator

Fitur Utama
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

Struktur Database
PanganBalik memiliki tiga tabel utama:
- merchants: menyimpan data UMKM.
- foods: menyimpan data makanan yang ditawarkan.
- reservations: menyimpan data pemesanan pelanggan.

Relasi database:
- Satu merchant dapat memiliki banyak foods.
- Satu food dapat memiliki banyak reservations.

Project Setup
Clone repository dan masuk ke folder project:
git clone URL_REPOSITORY_KAMU
cd panganbalik-api
```

Install dependencies:

```bash
npm install
```

Buat file `.env` di folder utama project dan isi dengan connection string Supabase:

```env
DATABASE_URL="URL_DATABASE_SUPABASE_KAMU"
```

Jangan membagikan file `.env` atau memasukkannya ke GitHub.

## Menjalankan Project

Jalankan backend dalam mode development:

```bash
npm run start:dev
```

Setelah server berjalan, dokumentasi Swagger dapat diakses melalui:

```text
http://localhost:3000/api
```




Nama Proyek: PanganBalik
Framework: NestJS
Database: PostgreSQL (Supabase)