# Panduan Urutan Pembuatan modul API Baru (Superapps HRIS)

Dokumen ini merangkum langkah-langkah *step-by-step* (urutan) yang digunakan dalam membuat fitur API baru (contohnya: Modul Pegawai, Pekerjaan, Diklat, dll) agar arsitektur *backend* tetap rapi dan terstandarisasi.

## 1. Menambahkan Model di Skema Prisma
Buka file skema prisma yang sesuai dengan domain (misal: `prisma/schema/sdm.prisma`) dan tambahkan definisi tabel relasional yang dibutuhkan.
Setelah ditambah, jika menggunakan migrasi jangan lupa untuk jalankan `npx prisma db push` atau `npx prisma migrate dev` lalu `npx prisma generate` untuk memperbarui tipe TypeScript.

## 2. Membuat File Interface / DTO (`[nama].interface.ts`)
Buat file ini di dalam folder modul Anda (misal `src/modules/hris/diklat/diklat.interface.ts`).
File ini berisi pendefinisian struktur data TypeScript:
- **`[Nama]Entity`**: Struktur balikan dari database.
- **`[Nama]CreateDTO`**: Struktur *payload* saat POST (insert).
- **`[Nama]UpdateDTO`**: Struktur *payload* saat PUT (update).

## 3. Membuat File Validasi (`[nama].validation.ts`)
Buat fungsionalitas validasi input untuk memastikan data dari *client* sesuai dengan struktur yang diharapkan.
- Gunakan pedoman *library* `zod` untuk membuat skema validasi (contoh: `z.object({ ... })`).
- Buat skema untuk operasi *Create* dan *Update* (biasanya turunan dari *Create* dengan fungsi `.partial()`).
- Terapkan fungsi tambahan dari Zod seperti `.refine()` untuk format khusus (contoh: validasi tanggal) serta `.min()` atau `.max()` untuk validasi panjang karakter.

## 4. Membuat File Repository (`[nama].repository.ts`)
Di folder yang sama, buat file repository untuk merangkum semua interaksi langsung ke database via Prisma Client.
- Gunakan *dependency injection* `prisma` core bawaan.
- Fungsi standar meliputi: `findMany` (beserta logika *pagination* standar lewat konstanta `PAGINATION.DEFAULT_LIMIT`), `findByIdPegawai`, `create`, `update`, dan `remove`.

## 5. Membuat File Service (`[nama].service.ts`)
Buat fungsionalitas logika bisnis (*business logic*) aplikasi. File ini akan "membungkus" Repository.
- Di sinilah data *payload* yang diterima diproses terlebih dahulu sebelum ke database. (Contoh: Mengubah inputan tanggal *string* menjadi `new Date()`).
- *Error Handling* tingkat awal seperti menangkap log error **P2025** Prisma dan mengembalikan pesan `"Data not found"`.

## 6. Membuat File Controller (`[nama].controller.ts`)
Controller bertugas memproses interaksi protokol HTTP. Controller akan menggunakan fungsi dari Service.
- Mengekstrak parameter HTTP dari `req.body`, `req.params`, dan `req.query`.
- Lakukan validasi input dengan mamasukkan data `req.body` ke dalam Zod schema (`namaSchema.parse(req.body)`) sebelum memanggil Service. *(opsional: tergantung apakah Anda membuat middleware khusus validasi atau langsung dipanggil di controller)*.
- Menerapkan blok pengecekan `try / catch` dan menyesuaikan HTTP Status yang akan dibalikkan (`200 OK`, `201 Created`, `400 Bad Request`, `404 Not Found`).
- Membalikan standar _Response JSON_: `{ success: boolean, data: any, message?: string }`.

## 7. Membuat File Routes (`[nama].route.ts`)
Definisikan *endpoint url path* menggunakan Express `Router()`.
- Petakan verba HTTP standar (`GET`, `POST`, `PUT`, `DELETE`) dan hubungkan ke fungsi-fungsi Controller yang baru saja dibuat.

## 8. Mendaftarkan Route ke Central Router Modul
Buka file router utama modul Anda (misalnya `src/modules/hris/hris.route.ts`).
- Segera _import_ file _route_ baru tersebut.
- Pasangkan pada _path URL base_ dengan fungsi `router.use()`, misalnya:
  `router.use("/diklat", diklatRoutes);`
> *(Catatan: URL dasar `/api/hris` atau `/api/master` sudah diatur dan dilempar secara otomatis oleh Central Root Router di `src/routes/index.ts` menuju file index `index.ts`)*.

## 9. Menambahkan Spesifikasi Swagger (`src/docs/.../[nama].yaml`)
Dokumentasikan *endpoint* API kedalam file berformat YAML mengikuti sintaks **OpenAPI 3.0**.
- Tentukan `schemas` referensi komponen.
- Atur parameter *security BearerToken*, deskripsi *body*, dan respon.
- Skema akan disusun otomatis oleh library `swagger-jsdoc` ke alamat endpoint dokumentasi: `/api-docs`.

## 10. Menulis Unit Tests (`src/test/[nama].service.spec.ts`)
Terakhir, buat tes unit (*unit tests*) untuk *logic* di dalam layer *Service* menggunakan **Jest**.
- Pisahkan logika database dengan menggunakan fitur *Mocking* (`jest.mock(...)`) pada *Repository*.
- Uji semua fungsi (*getAll*, *create*, *update*, *delete*, *etc*) beserta cabang kondisional *error-handling*.
- Jalankan pengecekan testing dengan `npm run test` *atau* `npx jest src/test/[nama].service.spec.ts`.
