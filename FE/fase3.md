# Fase 3 — Fondasi aplikasi dan kontrak data

**Status dokumen** — Rencana implementasi. Hasil yang dituju adalah build statis yang bisa diulang dari salinan proyek bersih, preview internal dengan data editorial lengkap, dan artefak produksi yang hanya berisi konten yang disetujui. Tim Fase 4–6 kemudian dapat menggunakan ID dan aturan publikasi yang sama untuk katalog, harga, profil, dan kontak.

**Hasil implementasi 12 Desember 2026.** Build preview dan publik berhasil diulang dari salinan sumber bersih dengan lockfile. Tujuh pengujian validator dan penyaringan lulus.

## Titik awal

[Konfigurasi aplikasi](package.json) menggunakan React lokal dan esbuild 0.25.12. Dari direktori FE, perintah `npm run build` membundel JSX ke `preview/app.js`. Perintah `npm run dev` memakai Python 3 untuk menyajikan direktori preview pada port 4173. Perubahan JSX saat ini memerlukan build ulang. Dokumen ini menggunakan stack tersebut sebagai dasar kerja. Usulan Next.js dalam TSD masih dapat diputuskan terpisah.

[Data program](src/programs.json) berisi empat layanan dan sebelas paket. Paket berada di dalam program induknya, harga disimpan sebagai angka, dan `proposedPromo` memuat calon nominal promo. [Komponen aplikasi](src/app.jsx) masih memuat profil singkat serta tujuan kontak secara langsung. Langkah di bawah mencakup keduanya agar data draft dapat disaring sebelum bundling.

## Urutan implementasi

1. **Buat build dapat diulang.** Catat versi Node, npm, dan Python yang digunakan. Simpan lockfile untuk esbuild, pertahankan lisensi React dan React DOM lokal, lalu uji instalasi bersih dan pembuatan ulang bundle. Buka hasil build melalui server lokal. Periksa bahwa skrip, stylesheet, dan aset vendor termuat dari keluaran yang sama.
2. **Migrasikan data tanpa mengubah perjalanan pengguna.** Beri ID eksplisit pada empat program dan sebelas paket, lalu pindahkan benefit, tutor, serta kontak dari komponen ke data editorial. Ubah pemilih program agar menyimpan ID. Periksa kembali pilihan General English, IELTS, TOEFL, dan jalur langsung mentoring.
3. **Validasi sebelum bundling.** Jalankan pemeriksaan bentuk data, ID, relasi, nominal, serta kelengkapan persetujuan sesuai mode build. Jika input salah, hentikan build dengan pesan yang memuat entitas, ID, dan field. Hasil build yang gagal harus mudah dibedakan dari artefak versi sebelumnya.
4. **Pisahkan keluaran preview dan produksi.** Preview menggunakan data draft dengan penanda internal. Untuk produksi, pilih record dan field yang disetujui terlebih dahulu, baru berikan hasil seleksi kepada bundler. Keluarkan catatan PIC, klaim tertunda, kontak belum terverifikasi, dan promo draft dari seluruh aset publik, termasuk JavaScript dan source map jika dibuat.

## Kontrak data yang diusulkan

Gunakan status publikasi eksplisit dengan nilai awal `draft`. Setiap ID unik dalam jenis entitasnya dan dipertahankan saat label tampilan diperbaiki. Nilai uang menggunakan bilangan bulat positif dalam IDR. ID berikut adalah contoh untuk implementasi.

| Entitas | Field inti | Aturan penggunaan |
| --- | --- | --- |
| Program | id, name, description, skills, deliveryMode, scheduleText, status | Contoh ID `ielts`. Mentoring tetap valid dengan daftar paket kosong. |
| Paket | id, programId, name, meetings, price, currency, status | Contoh `ielts-premium`. Induk harus ada, jumlah pertemuan merupakan bilangan bulat positif, dan harga publik memerlukan persetujuan. |
| Promo | id, packageId, promoPrice, startDate, endDate, status | Nominal maksimal sebesar harga acuan paket. Tanggal boleh kosong untuk draft. Persetujuan publik memerlukan periode lengkap, urutan tanggal valid, dan zona waktu bisnis yang disepakati. |
| Benefit | id, text, programIds, packageIds, status | Setiap rujukan harus ada. Hubungkan fasilitas hanya ke layanan atau paket yang berhak menurut inventaris editorial. |
| Tutor | id, displayName, role, bio, photo, achievements, status | Saring foto dan klaim sesuai izin masing-masing. Persetujuan nama dan peran hanya mencakup kedua field tersebut. |
| Kontak | id, channel, destination, verified, status | Validasi tujuan menurut kanal. WhatsApp hanya masuk keluaran publik setelah nomor resmi terverifikasi dan disetujui. |
| FAQ | id, question, answer, order, status | Daftar kosong valid. Pertanyaan dan jawaban resmi harus lengkap untuk publikasi. |

**Contoh migrasi.** Untuk TOEFL Premium, simpan harga acuan 1500000 pada paket dan nominal 1400000 pada promo draft. Pertahankan periode kosong sampai PIC memberikan tanggal. Simpan hanya satu sumber nominal untuk setiap fungsi tersebut. Data publik sebuah paket juga bergantung pada status program induknya. Jika induk belum disetujui, paket terkait ikut tersaring.

## Pemeriksaan penerimaan

| Skenario | Tindakan | Hasil yang diharapkan |
| --- | --- | --- |
| Build bersih | Instal dari lockfile, hapus keluaran di salinan kerja sementara, buat ulang preview, lalu buka halaman. | Empat layanan dapat dipilih. Jumlah paket per layanan berturut-turut 3, 4, 4, dan 0. Kartu IELTS Premium menunjukkan 20 pertemuan. |
| Relasi rusak | Pada salinan data uji, ganti programId paket `ielts-premium` menjadi ID yang belum terdaftar. | Build gagal sebelum menerbitkan keluaran baru. Pesan menunjukkan paket dan rujukan programId yang salah. |
| Periode promo terbalik | Isi tanggal akhir promo sebelum tanggal mulai pada salinan data uji. | Build gagal dan pesan menunjukkan ID promo serta field tanggal yang harus diperbaiki. |
| Batas nilai | Uji ID ganda, pertemuan nol, dan promo yang lebih mahal dari harga acuan. | Validator menyebut record dan aturan yang dilanggar pada setiap percobaan. |
| Penyaringan produksi | Masukkan teks penanda unik pada bio draft dan tujuan kontak belum terverifikasi, lalu buat build produksi. | Penanda tidak ditemukan di HTML, JS, JSON, dan source map hasil build. Link dan navigasi hanya menuju konten yang tersedia. |
| Semua konten masih draft | Buat keluaran produksi dari inventaris Fase 1 dengan status awal sebenarnya. | Hasil seleksi konten bisnis kosong dan status kesiapan menyebut konten yang menunggu persetujuan. Preview internal tetap dapat digunakan untuk review. |

## Kriteria selesai dan serah terima

Fase 3 selesai setelah tim dapat mengulang build bersih, menjalankan dua alur Fase 0 menggunakan data hasil migrasi, menunjukkan kegagalan pada contoh input salah, dan memeriksa isi artefak produksi. Catat perintah aktual, versi alat, hasil tiap skenario, serta lokasi keluaran preview dan produksi. Fase 4 menggunakan ID program untuk navigasi, Fase 5 memakai relasi paket dan promo, dan Fase 6 memakai data profil serta kontak yang telah disaring.

Acuan keputusan proyek tersedia di [rencana pengembangan](fasepengembangan.md), [ruang lingkup MVP](fase0.md), [inventaris editorial](fase1.md), [panduan review prototipe](fase2.md), dan [spesifikasi FE](FE.md).

### Perintah untuk implementasi saat ini

Jalankan dari direktori FE dengan Node.js 24 dan npm 11. Build memakai esbuild 0.28.2 dari lockfile. Server preview opsional memakai Python 3.

```sh
npm ci
npm test
npm run build
npm run build:public
npm run dev
```

Preview tersedia di `preview/index.html` dan hasil seleksi publik di `public/index.html`. Keduanya juga dapat dibuka langsung sebagai file. Input build berada di `src/`, sehingga kedua keluaran bisa dibuat ulang tanpa bergantung pada bundle sebelumnya.
