# Fase 0 — Ruang lingkup MVP Ninz English

Hasil kerja per 12 Desember 2026. Berdasarkan arahan pengguna, MVP menggunakan frontend dengan tautan ke kanal kontak. Pengunjung dapat memilih layanan dan memulai percakapan dengan Ninz English. Pendaftaran, pembayaran, dan tindak lanjut berlangsung di luar alur website. Persetujuan konten dan penerimaan oleh client masih terbuka.

## Dua perjalanan yang akan diperiksa pada preview

1. **Calon peserta kursus** membuka hero, memilih IELTS Preparation, membandingkan jumlah pertemuan Standard dan Premium, lalu memilih kanal kontak. Reviewer perlu dapat menemukan kedua jumlah pertemuan di program yang sama dan mengetahui tujuan tautan sebelum membukanya.
2. **Calon mentee** membuka Scholarship Mentoring dari katalog, membaca cakupan pendampingan essay dan dokumen, lalu menuju kontak konsultasi. Jalur ini langsung tersedia dari detail mentoring meskipun harga, jumlah sesi, dan profil mentor belum siap dipublikasikan.

## Isi preview pertama

| ID BRD | Bagian halaman | Keputusan untuk preview dan publikasi |
| --- | --- | --- |
| FR-01 | Header dan hero | Tampilkan identitas Ninz English, CTA ke program dan kontak, serta poster buku untuk komposisi hero. Pilih tagline publik bersama client. |
| FR-02 | Tentang | Siapkan tempat untuk deskripsi resmi. Tampilkan section dan tautan menunya ketika naskah tersedia. |
| FR-03 | Katalog | Perlihatkan General English, IELTS Preparation, TOEFL Preparation, dan Scholarship Mentoring. |
| FR-04 | Detail program | Tampilkan materi, metode belajar, jadwal, dan benefit sesuai data tiap program. |
| FR-05 | Paket dan harga | Gunakan daftar 11 paket sebagai bahan review internal. Nominal publik mengikuti price list yang disahkan. |
| FR-06 | Tutor dan mentor | Review rancangan profil Nina, Farida, dan Erina. Publikasi foto dan klaim mengikuti izin masing-masing. |
| FR-07 | Scholarship Mentoring | Sajikan manfaat dan jalur konsultasi. Harga dan jumlah sesi menunggu informasi dari client. |
| FR-08 | Kontak dan footer | Siapkan Instagram dan email sesuai BRD. Aktifkan kanal publik sesudah verifikasi tujuan, termasuk nomor resmi untuk WhatsApp. |
| FR-09 | Form inquiry | Ditunda sesuai pilihan MVP berbasis tautan kontak. |
| FR-10 | Promo pada kartu paket | Bersyarat. Gunakan keadaan tanpa promo untuk preview utama. Label promo memerlukan nominal dan periode yang disetujui. |
| FR-11 | FAQ | Bersyarat. Tampilkan ketika pertanyaan dan jawaban resmi tersedia. |

## Keputusan teknis awal

| Topik | Acuan kerja | Status |
| --- | --- | --- |
| Arsitektur | Frontend statis dengan CTA ke layanan eksternal. CMS, dashboard siswa, booking, dan pembayaran berada di luar MVP dasar. | Ruang lingkup kerja mengikuti arahan pengguna dan BRD. |
| Navigasi | Satu halaman dengan anchor untuk kedua perjalanan di atas. | Asumsi preview yang dapat dievaluasi pada Fase 2. |
| Stack | Next.js, React, dan TypeScript dengan keluaran statis. | Usulan TSD untuk dikonfirmasi sebelum menyiapkan aplikasi pada Fase 3. |
| Pembaruan konten | Simpan data program dan paket terpusat. Alur perubahan melalui edit data, review preview, build, dan deployment. | Pendekatan kerja MVP yang diusulkan. |
| Lingkungan | Development lokal, preview terpisah untuk review, lalu produksi pada domain resmi. | Penyedia hosting, akun, dan domain masih terbuka. |
| Hero | Poster buku untuk preview pertama. Uji animasi buku 3D dan versi reduced motion pada Fase 7. | Konsep mengikuti arahan animasi. Pilihan runtime menunggu hasil prototipe. |

## Pertanyaan yang perlu dijawab

Kolom penjawab menunjukkan **peran yang diusulkan**. Perwakilan Ninz English perlu menetapkan nama PIC dan pihak yang berwenang menyetujui hasil.

| Pertanyaan | Penjawab | Dampak dan waktu kebutuhan |
| --- | --- | --- |
| Siapa PIC konten dan siapa yang berwenang menerima UAT? | Pemilik bisnis Ninz English | Fase 1 memerlukan kontak sumber. Fase 8 memerlukan penerima hasil UAT. |
| Tagline, logo, foto, bio, dan klaim mana yang diizinkan? | PIC konten bersama tutor atau mentor terkait | Fase 1 menginventarisasi aset. Fase 2 memakai materi yang tersedia. Fase 6 mengikuti izin publikasi. |
| Berapa harga final tiap paket, khususnya TOEFL Premium, serta kapan setiap promo mulai dan berakhir? | PIC harga yang ditunjuk pemilik bisnis | Fase 1 merekonsiliasi nominal. Fase 5 menggunakan harga dan periode yang telah disahkan. |
| Benefit dan durasi mana berlaku pada masing-masing paket? Apa cakupan mentoring yang boleh ditampilkan? | PIC akademik atau tutor terkait | Menentukan isi detail program pada Fase 4 dan kartu paket pada Fase 5. |
| Kanal mana yang diprioritaskan untuk inquiry dan berapa nomor WhatsApp resmi? | PIC operasional Ninz English | Menentukan CTA utama dan tujuan tautan pada Fase 6. |
| Apakah navigasi satu halaman memudahkan kedua alur dan stack usulan cocok dengan hosting? | Project owner dan pengembang FE | Navigasi diuji pada Fase 2. Keputusan stack digunakan pada Fase 3. |
| Siapa pemilik akun hosting dan domain serta siapa yang memiliki akses deployment? | Project owner dan pengelola domain | Menentukan URL review pada Fase 8 dan akses rilis pada Fase 9. |

**Serah terima ke Fase 1.** Gunakan empat layanan dan 11 paket sebagai daftar awal inventaris. Prioritaskan selisih harga TOEFL Premium, periode promo, izin foto, dan nomor WhatsApp. Pertanyaan yang masih terbuka dapat dicatat bersama status tiap item selama persiapan preview.

**Acuan:** [BRD bagian 6–10 dan 13–15](../BRD_Ninz_English_v1.1.docx), [TSD bagian 2–3, 5–7 dan 14–15](../TSD_Ninz_English_v1.0.docx), [spesifikasi frontend](FE.md), [desain](desain.md), [animasi](animasi.md), dan [rencana pengembangan](fasepengembangan.md).
