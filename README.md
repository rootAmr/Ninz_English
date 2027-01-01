# Ninz English

## Deploy ke Vercel

1. Buka [New Project](https://vercel.com/new) dan impor repo GitHub ini.
2. Gunakan branch produksi `main`, Root Directory `./` dan Framework Preset **Other**.
3. Biarkan pengaturan build mengikuti [vercel.json](vercel.json). Vercel menginstal dependensi di `FE`, menjalankan tes, lalu menyajikan isi `FE/public`.
4. Untuk demo lengkap, biarkan `SITE_ORIGIN` dan `ENABLE_DRAFT_PREVIEW` kosong lalu pilih **Deploy**. Build default Vercel menyertakan katalog draft, termasuk harga, tutor dan kontak. Semua pengunjung yang bisa membuka URL dapat melihat data tersebut.

### Demo dan persetujuan konten

Periksa label “Pratinjau · Konten draft” dan buka setiap program untuk melihat paketnya. Demo menggunakan `noindex,nofollow`. Untuk membatasi akses ke tim, gunakan Deployment Protection di Vercel.

Untuk menampilkan hanya konten yang disetujui sebelum rilis, setel `ENABLE_DRAFT_PREVIEW=false` dan deploy ulang. Jika semua program masih draft, mode ini menampilkan “Informasi layanan sedang disiapkan.”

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
