# Fase 5–9 Pengembangan Website Ninz English

Dokumen ini memandu pekerjaan dari penyajian paket sampai rilis website. Titik awalnya adalah aplikasi frontend React dengan empat program dan 11 paket pada preview internal. Pada 12 Desember 2026, data katalog, tutor, dan kontak masih berstatus draft. Build publik saat ini hanya menampilkan halaman persiapan karena belum ada data bisnis yang disetujui untuk publikasi.

Urutan kerja utama adalah **Fase 5 harga → Fase 6 profil dan kontak → Fase 7 animasi → Fase 8 QA dan UAT → Fase 9 rilis**. Pembuatan aset animasi dapat berjalan setelah komposisi hero disepakati. Fase 8 memeriksa hasil gabungan dari seluruh fase sebelumnya.

## Acuan dan aturan bersama

| Acuan | Pemakaian |
| --- | --- |
| [BRD v1.1](../BRD_Ninz_English_v1.1.docx) dan [TSD v1.0](../TSD_Ninz_English_v1.0.docx) | Kebutuhan FR-05–FR-11, daftar paket draft, kriteria AC-01–AC-10, serta skenario TC-01–TC-11. Keduanya masih berstatus draft. |
| [Spesifikasi FE](FE.md) dan [desain UI](desain.md) | Satu sumber data untuk harga, perbandingan paket, profil, CTA, struktur halaman, dan responsif. |
| [Rancangan animasi](animasi.md) | Storyboard hero 3D, gerak UI, poster statis, reduced motion, dan pengujian performa. |
| [Inventaris Fase 1](fase1.md) dan [kontrak Fase 3](fase3.md) | Status editorial dan skema program, paket, promo, benefit, tutor, serta kontak. |
| [Implementasi Fase 4](fase4.md) | Alur dari katalog ke detail program dan kontak, termasuk menu mobile. |

Data yang telah disetujui client dicatat bersama nama pemberi persetujuan, tanggal, nilai yang disahkan, dan sumber konfirmasi. Pengembang memperbarui status pada [data editorial](src/programs.json) berdasarkan catatan itu. Status `approved` pada file merupakan tindakan pengembang setelah pemeriksaan, bukan bukti persetujuan tersendiri. Penanda draft tetap terlihat pada preview internal.

## Fase 5 — Paket, harga, dan promo

### Tujuan dan titik awal

Calon peserta dapat membandingkan paket dalam program yang tepat, membaca jumlah pertemuan dan harga dalam Rupiah, lalu menuju konsultasi. [Aplikasi saat ini](src/app.jsx) telah merender 3 paket General English, 4 paket IELTS, dan 4 paket TOEFL dalam panel program terpilih. Paket belum menampilkan benefit per paket atau CTA pada masing-masing kartu. Skema promo sudah ada di [validator data](scripts/data.mjs), tetapi periode promo belum tersedia dan harga promo belum dirender.

### Pekerjaan

1. Cocokkan daftar 11 paket dengan price list final client. Simpan harga acuan sebagai bilangan bulat IDR pada paket. Simpan harga promo dan periodenya pada entitas promo yang merujuk ke ID paket. Konfirmasi khusus TOEFL Premium, yaitu Rp1.400.000 dari Rp1.500.000 menurut keterangan tertulis di BRD.
2. Petakan benefit yang disetujui ke program atau paket. Kartu paket menampilkan nama, jumlah pertemuan, harga yang berlaku, benefit terkait, dan CTA yang menuju kanal konsultasi. Jika suatu harga masih menunggu keputusan, tampilkan jalur konsultasi tanpa nominal final.
3. Susun pilihan program untuk bagian harga. Program yang dipilih di katalog dan bagian paket harus sama. Perubahan pilihan mempertahankan fokus pada kontrol program dan memperbarui isi tanpa memindahkan halaman secara tiba-tiba.
4. Definisikan zona waktu bisnis, misalnya `Asia/Makassar` setelah dikonfirmasi. Gunakan tanggal mulai dan akhir yang disetujui. Pada hari awal dan hari akhir, tentukan apakah promo berlaku sepanjang hari kalender setempat. Hitung status promo saat halaman dibuka agar tanggalnya tetap akurat meskipun situs statis belum dibangun ulang.
5. Periksa logika promo terhadap harga acuan. Promo memerlukan status approved, periode lengkap dan valid, serta nominal yang tidak melebihi harga acuan. Saat promo belum mulai atau sudah selesai, tampilkan harga reguler. Saat periode kosong, jangan tampilkan label promo atau harga dicoret.

### Kasus uji dan hasil

| Kasus | Hasil yang diperlukan |
| --- | --- |
| Pengunjung memilih General English, IELTS, lalu TOEFL | Panel paket berganti 3, 4, dan 4 kartu tanpa mencampur program. |
| Pengunjung memilih Scholarship Mentoring | Manfaat dan CTA konsultasi tetap tersedia tanpa harga atau pemilih paket. |
| Paket memiliki harga final | Nama, jumlah meeting, harga IDR, benefit yang berlaku, dan CTA terbaca di kartu yang sama. |
| Promo sebelum tanggal mulai, pada tanggal mulai, pada tanggal akhir, dan sesudahnya | Harga serta label mengikuti aturan periode yang disepakati di zona waktu bisnis. |
| Promo belum memiliki periode atau harga belum disahkan | Informasi draft tetap berada di preview. Keluaran publik memakai informasi yang telah disetujui. |
| Refresh pada fragmen detail IELTS | Program IELTS dan paketnya tetap terbuka. |

**Kriteria selesai:** PIC dapat mencocokkan semua harga yang diterbitkan dengan daftar final, dan pengujian batas tanggal promo lulus. Bukti serah terima meliputi price list yang disetujui, pemetaan benefit, hasil uji periode, serta versi build preview.

## Fase 6 — Profil tutor dan kanal kontak

### Tujuan dan titik awal

Pengunjung dapat memahami peran tutor yang telah disetujui dan menghubungi kanal resmi dari hero, detail program, kartu paket, bagian kontak, atau footer. Preview saat ini menampilkan nama dan peran tiga tutor. [Data kontak](src/programs.json) memuat kandidat Instagram `@ninzenglish` dan email `ninzenglish@gmail.com` dengan `verified: false`. Nomor WhatsApp resmi belum tersedia.

### Pekerjaan

1. Dapatkan foto, bio, ejaan nama, peran, dan persetujuan setiap klaim. Khusus Ms. Nina dan Ms. Farida, periksa skor, pengalaman, status GKS, serta angka mentee. Simpan persetujuan per item agar persetujuan nama tidak otomatis menerbitkan seluruh klaim.
2. Tampilkan profil yang siap publikasi dengan foto yang memiliki izin, teks alternatif, nama, peran, dan klaim yang disahkan. Jika satu profil masih menunggu persetujuan, profil lain tetap dapat tampil. Tautan “Kenali mentor” dari Scholarship Mentoring hanya muncul ketika target profilnya tersedia.
3. Tetapkan satu daftar kanal yang dipakai semua CTA. Periksa tujuan Instagram dan email bersama PIC operasional. Tambahkan WhatsApp setelah nomor resmi dikonfirmasi, format tautan diperiksa, dan percakapan uji membuka nomor yang benar.
4. Pastikan CTA yang muncul pada hero, kartu paket, detail mentoring, bagian kontak, dan footer menuju tindakan yang konsisten. Saat suatu kanal tidak tersedia, tawarkan kanal aktif lainnya. Catat tujuan yang dipakai pada build preview dan build publik.
5. Uji pada mobile dan desktop. Ikuti satu paket IELTS dan satu layanan mentoring sampai kanal kontak benar-benar terbuka. Periksa label tautan, fokus keyboard, dan perubahan tampilan saat foto belum ada.

### Kasus uji dan hasil

| Kasus | Hasil yang diperlukan |
| --- | --- |
| Hanya sebagian profil disetujui | Halaman tetap rapi dan tidak membuat tautan ke profil yang tersembunyi. |
| Semua profil masih draft | Bagian tutor dan tautan menunya mengikuti konten publik yang tersedia. |
| Email dan Instagram disetujui | Tujuan aktual cocok dengan catatan PIC. |
| WhatsApp belum diverifikasi | Tautan WhatsApp tidak muncul pada build publik. |
| WhatsApp sudah diverifikasi | CTA membuka nomor resmi pada ponsel dan desktop. |
| Pengunjung berasal dari paket atau mentoring | Jalur konsultasi mencapai bagian kontak atau kanal yang sama. |

**Kriteria selesai:** PIC dapat menelusuri setiap profil dan kanal publik ke persetujuannya. Bukti serah terima meliputi daftar izin, pemeriksaan tautan aktual, serta hasil dua alur konsultasi.

## Fase 7 — Animasi UI dan hero 3D

### Tujuan dan titik awal

Hero memberi kesan belajar yang hidup dengan satu scene buku 3D dan empat bentuk yang mewakili layanan. [Preview saat ini](preview/index.html) memakai ilustrasi sampul buku berbasis CSS. Ilustrasi itu dapat menjadi pembanding visual sebelum scene 3D tersedia.

### Pekerjaan

1. Review storyboard, warna, dan pose akhir buku bersama pemilik brand. Buat poster statis dari pose akhir dengan ukuran area yang sama seperti scene. Pastikan teks hero dan CTA tetap berada di HTML.
2. Buat prototipe satu scene dengan React Three Fiber atau Spline. Bandingkan ukuran aset, kemudahan revisi, dan hasil pada ponsel sasaran sebelum memilih runtime. Intro buku berlangsung sekali sekitar 0,9–1,4 detik lalu berhenti. Gerak pointer dibuat kecil dan berhenti saat tidak dipakai.
3. Muat scene setelah konten hero terlihat. Pertahankan poster hingga scene siap. Hentikan pekerjaan render saat scene diam, section keluar viewport, atau tab browser tersembunyi. Jika WebGL gagal, tampilkan poster.
4. Terapkan transisi singkat pada kartu program, pergantian paket, dan CTA. Pengaturan `prefers-reduced-motion` menampilkan poster dan konten secara langsung serta menonaktifkan parallax, tilt, dan scroll halus.
5. Uji 3D dan poster pada perangkat serta jaringan yang sama. Catat waktu muncul CTA, kelancaran scroll, pergeseran layout, dan respons interaksi. Putuskan varian rilis berdasarkan hasil tersebut.

### Kasus uji dan hasil

| Kasus | Hasil yang diperlukan |
| --- | --- |
| Muat awal dengan koneksi lambat | Judul, program, dan CTA dapat dipakai saat scene belum siap. |
| Scene selesai intro | Objek berhenti dan tidak terus membebani perangkat. |
| WebGL gagal | Poster muncul tanpa menutupi teks atau merusak navigasi. |
| Reduced motion aktif | Poster dan konten langsung terlihat. Gerak dekoratif berhenti. |
| Ukuran mobile dan desktop | Scene tidak menutup CTA dan tidak menggeser layout saat dimuat. |

**Kriteria selesai:** ada dua varian preview yang dapat dibandingkan, hasil uji perangkat tercatat, dan PIC menyetujui visual yang dipilih untuk build UAT. Scene 3D dapat dipilih setelah memenuhi batas performa yang disepakati.

## Fase 8 — QA integrasi dan UAT

### Tujuan dan prasyarat

Fase ini memeriksa satu build staging yang menggabungkan hasil Fase 4–7. Catat ID build, URL, perangkat, browser, kondisi jaringan, tanggal, dan sumber data konten yang diuji. Gunakan alur kursus dan mentoring dari [Fase 0](fase0.md).

### Matriks pemeriksaan

| Area | Skenario | Bukti penerimaan |
| --- | --- | --- |
| Identitas dan katalog | Buka hero, temukan empat layanan, buka detail masing-masing, periksa tagline dan materi. | Naskah cocok dengan konten final client. AC-01–03 dan TC-01–03. |
| Paket dan promo | Cocokkan 11 paket dengan price list, periksa benefit dan batas periode. | Jumlah pertemuan serta harga benar. Promo mengikuti tanggal sah. AC-04–05 dan TC-04–05. |
| Profil | Bandingkan foto, peran, dan klaim dengan daftar izin. | Hanya item yang disetujui tampil. AC-06 dan TC-06. |
| Kontak | Buka Instagram, email, dan WhatsApp bila tersedia dari CTA terkait. | Tujuan aktual cocok dengan kanal resmi. AC-07 dan AC-09 serta TC-07–09. |
| Responsif dan keyboard | Uji lebar mulai 320 px, tablet, desktop, menu, tab program, fokus, dan reduced motion. | Tidak ada konten terpotong atau tautan yang tidak dapat diakses. AC-08–09 dan TC-10. |
| Performa dan metadata | Ukur LCP, INP, CLS sesuai kondisi uji, periksa title, description, canonical, Open Graph, sitemap, dan robots. | Hasil dicatat terhadap target yang disepakati. NFR-02, NFR-07, NFR-08. |

TSD mengusulkan LCP ≤ 2,5 detik, INP ≤ 200 ms, dan CLS ≤ 0,1. Tim dan PIC menetapkan kondisi ukur sebelum menjadikannya gerbang penerimaan. Uji browser modern Chrome, Safari, Firefox, dan Edge serta Android/iOS yang tersedia. Catat pengujian lokal, staging, dan lapangan sesuai lingkungannya. TC-11 berlaku jika form inquiry disetujui pada perubahan ruang lingkup berikutnya.

### Penanganan temuan dan UAT

1. Catat langkah reproduksi, hasil aktual, hasil yang diharapkan, perangkat, serta bukti layar untuk setiap temuan.
2. Perbaiki temuan yang menghalangi pengunjung menemukan program, membaca harga, atau menghubungi Ninz English. Uji ulang skenario terkait dan alur utama setelah perubahan.
3. Minta PIC memeriksa build staging yang sama, termasuk harga, profil, kontak, serta pilihan hero. Simpan keputusan yang menyebut versi build dan tanggal.

**Kriteria selesai:** semua skenario yang masuk ruang lingkup memiliki status dan bukti. Temuan yang menghalangi alur utama selesai diuji ulang, lalu PIC memberikan keputusan tertulis untuk build yang akan dirilis.

## Fase 9 — Rilis, pemeriksaan produksi, dan serah terima

### Prasyarat rilis

Build staging yang diterima pada Fase 8 tersedia. Domain, DNS, hosting, HTTPS, dan akses deployment telah ditetapkan. Harga, kontak, profil, serta aset yang muncul pada build publik memiliki persetujuan yang dapat ditelusuri. Build publik berisi konten yang hendak ditampilkan. Pada status data saat dokumen ini dibuat, seluruh program masih draft sehingga rilis halaman layanan menunggu keputusan konten client.

### Langkah rilis

1. Catat versi build UAT dan simpan hasil build serta aset yang terpasang. Siapkan langkah untuk memulihkan versi produksi sebelumnya.
2. Pasang build yang diterima pada domain resmi. Periksa HTTPS, pemuatan aset, title, canonical, robots, sitemap, dan Open Graph memakai URL produksi.
3. Dari ponsel, ikuti alur General English atau IELTS hingga kontak. Ulangi alur Scholarship Mentoring hingga konsultasi. Periksa nomor tujuan, nominal, masa promo, foto, serta varian hero pada koneksi lambat.
4. Catat hasil smoke test, URL, waktu pemeriksaan, versi build, temuan, dan pihak yang menangani temuan setelah rilis.
5. Serahkan cara mengubah harga atau kontak dari sumber data ke preview, review PIC, build publik, dan deployment. Sertakan cara memulihkan build sebelumnya serta pemilik akses hosting dan domain.

**Kriteria selesai:** URL publik dan hasil smoke test tercatat, pengelola mengetahui alur perubahan konten, dan versi yang dapat dipulihkan tersedia. Perubahan konten setelah rilis mengikuti review preview dan persetujuan PIC sebelum build baru diterbitkan.

## Hubungan antarhasil

| Hasil fase | Dipakai pada fase berikutnya |
| --- | --- |
| Daftar harga, benefit, dan aturan promo dari Fase 5 | Pemeriksaan konten dan periode pada Fase 8 serta smoke test Fase 9. |
| Profil dan tujuan kontak dari Fase 6 | Uji alur konsultasi pada Fase 8 dan produksi. |
| Pilihan visual hero beserta hasil uji dari Fase 7 | Pengujian reduced motion dan performa pada Fase 8. |
| Build staging dan keputusan UAT dari Fase 8 | Versi yang dipasang dan diverifikasi pada Fase 9. |

## Hasil implementasi 12 Desember 2026

Preview berjalan di http://127.0.0.1:4173/. Build menggunakan React dan esbuild yang sudah ada. Scene hero menggunakan Three.js langsung dengan mesh buku dan empat elemen berwarna. Intro transform berjalan sekali, lalu rendering berhenti. Ilustrasi CSS tetap digunakan saat scene gagal dimuat, saat reduced motion aktif, atau ketika halaman dibuka langsung sebagai file.

| Fase | Hasil aktual | Pekerjaan yang masih terbuka |
| --- | --- | --- |
| 5 | CTA per kartu, benefit per paket, pemilihan promo approved berdasarkan hari kalender dalam zona waktu masing-masing, serta pembaruan jam saat halaman terbuka. | Harga final, tanggal promo, dan zona waktu bisnis belum diberikan client. |
| 6 | Data detail profil mendukung bio, foto lokal, dan pencapaian dengan status per item. Penyaringan kontak publik mensyaratkan verifikasi. | Foto, klaim, nomor WhatsApp, dan konfirmasi kanal resmi masih menunggu PIC. |
| 7 | Satu scene Three.js dimuat terpisah, berhenti saat diam atau tidak terlihat, dengan fallback CSS dan reduced motion. | Gerak membuka halaman buku yang lebih rinci dan poster yang identik dengan pose 3D perlu penyempurnaan visual. |
| 8 | Delapan uji data lulus. Chrome otomatis lulus pada lebar 320, 768, 1440 px untuk alur IELTS, mentoring, menu Escape, tanpa overflow, scene 3D, reduced motion, dan tanpa page error. Screenshot desktop diperiksa. | Safari, Firefox, Edge, perangkat fisik, pengukuran CWV dan UAT client belum dilakukan. |
| 9 | Perintah release menghasilkan canonical, metadata dasar Open Graph, robots, sitemap, serta arsip build bertanggal setelah konfigurasi tersedia. | Domain, hosting, persetujuan konten, aset Open Graph final, deployment, smoke test publik dan persetujuan UAT belum tersedia. |

### Menjalankan dan memeriksa

Dari direktori FE, gunakan perintah berikut. Server preview harus berjalan saat pengujian browser dijalankan.

```sh
npm ci
npm test
npm run build
npm run build:public
npm run dev
npm run test:browser
```

Berkas sumber ada di src. Folder preview dan public dihasilkan ulang oleh build. Tambahkan foto yang disetujui ke src/static/images dan rujuk melalui profileDetails dengan kind photo. Persetujuan bio atau pencapaian memakai record tersendiri pada daftar tersebut. Harga promo draft tetap tidak ditampilkan sebagai promo aktif.

Setelah domain dan konten final tersedia, jalankan release dengan SITE_ORIGIN berisi URL HTTPS resmi. Skrip memerlukan empat program approved dan setidaknya satu kontak terverifikasi. Arsip tersimpan di releases dan berisi isi folder public. Pengelola dapat mengunggah arsip build yang disetujui ke hosting statis pilihan client. Untuk pemulihan, gunakan arsip versi sebelumnya yang sudah diuji dan ulangi smoke test tujuan kontak serta harga setelah pemulihan.

Status di atas merupakan hasil lokal. Fase 8 dan 9 tetap terbuka sampai bukti UAT dan produksi tersedia.
