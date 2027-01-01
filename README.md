# Ninz English

## Deploy ke Vercel

1. Buka [New Project](https://vercel.com/new) dan impor repo GitHub ini.
2. Gunakan branch produksi `main`, Root Directory `./` dan Framework Preset **Other**.
3. Biarkan pengaturan build mengikuti [vercel.json](vercel.json). Vercel menginstal dependensi di `FE`, menjalankan tes, lalu menyajikan isi `FE/public`.
4. Untuk deployment awal, kosongkan variabel di bawah dan pilih **Deploy**. Saat semua program masih draft, halaman menampilkan “Informasi layanan sedang disiapkan.” Halaman memakai `noindex,nofollow`.

### Review internal

Untuk melihat seluruh katalog draft, batasi akses deployment Preview ke tim terlebih dahulu. Atur `ENABLE_DRAFT_PREVIEW=true` hanya pada **Preview** dan pastikan System Environment Variables tersedia agar `VERCEL_ENV` bernilai `preview`. Deploy branch selain `main` dan cek label “Preview internal · Konten draft”. Buat deployment baru dari `main` untuk produksi karena hasil build preview berisi draft.

### Rilis katalog

Setelah persetujuan konten, perbarui `status` masing-masing entri di [programs.json](FE/src/programs.json) menjadi `approved`. Periksa harga dan tujuan kontak. Setel `verified: true` untuk kontak yang telah diverifikasi.

Tambahkan `SITE_ORIGIN` di **Production** dengan URL HTTPS resmi, lalu deploy ulang. Ini menjalankan `npm run release` yang memerlukan empat program approved dan minimal satu kontak approved yang terverifikasi. Periksa tautan kontak, harga, URL canonical, `/robots.txt` dan `/sitemap.xml` pada domain produksi.

## Uji build dari root repo

```sh
npm --prefix FE ci --include=dev
npm --prefix FE test
VERCEL_ENV=production npm --prefix FE run build:vercel
python3 -m http.server 4180 --bind 127.0.0.1 --directory FE/public
```

Buka [versi publik lokal](http://127.0.0.1:4180/). Untuk preview lokal dengan draft, jalankan `npm --prefix FE run build` lalu `npm --prefix FE run dev` dan buka [preview](http://127.0.0.1:4173/).
