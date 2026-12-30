# csTheme
csTheme adalah website untuk mencari inspirasi dan mengajukan tema warna untuk website timer rubik favorit para speedcuber, yaitu cstimer.net

## Menjalankan project

Project ini menggunakan React, Vite, React Router, dan Tailwind CSS.

```bash
npm install
npm run dev
```

Buka alamat yang ditampilkan Vite (default: `http://localhost:5173`). Halaman utama dan login berjalan sebagai route di dalam satu React single-page application.

## Fitur saat ini

- Galeri tema csTimer dirender dari state React dan setiap tema memiliki key unik.
- Halaman Theme Submission memiliki preview timer dan delapan color picker controlled; submit menambahkan tema ke daftar secara langsung di state aplikasi.
- Pesan kondisi kosong tersedia untuk daftar tema yang belum memiliki data.
- Autentikasi login masih berupa preview UI dan belum tersambung ke backend.
