# Fase pengembangan landing page Ninz English

Tim mengembangkan satu landing page frontend dengan alur **lihat program → bandingkan paket → hubungi Ninz English**. Untuk Scholarship Mentoring, pengunjung dapat langsung berkonsultasi setelah membaca cakupan pendampingan. Rencana ini memakai keputusan proyek untuk MVP berbasis tautan kontak. BRD dan TSD masih berstatus draft.

## Dasar perencanaan

| Dokumen | Keputusan yang diambil sebagai acuan |
| --- | --- |
| [BRD v1.1](../BRD_Ninz_English_v1.1.docx) | Empat layanan, daftar paket untuk review, kebutuhan publikasi, dan kriteria penerimaan AC-01 sampai AC-10. |
| [TSD v1.0](../TSD_Ninz_English_v1.0.docx) | Arsitektur statis, pilihan stack, model data, lingkungan rilis, dan skenario TC-01 sampai TC-11. |
| [Spesifikasi frontend](FE.md) | Satu sumber data untuk konten, validasi harga dan promo, izin profil, serta verifikasi tujuan CTA. |
| [Desain UI/UX](desain.md) | Urutan section, navigasi anchor, perbandingan paket, tata letak responsif, serta kebutuhan aset. |
| [Rancangan animasi](animasi.md) | Storyboard buku 3D, transisi antarmuka, poster statis, preferensi pengurangan gerak, dan uji performa. |
| [Rincian Fase 5–9](fase5-9.md) | Langkah implementasi harga, profil, kontak, animasi, QA, UAT, rilis, dan kriteria selesai tiap fase. |

## Cara memakai rencana

Setiap kotak adalah pekerjaan yang direncanakan. Tim bisa mulai membuat prototipe setelah bahan preview tersedia. Persetujuan harga, foto, dan nomor kontak diperlukan saat memilih konten untuk produksi. Fase 4–6 dapat dikerjakan bersamaan setelah struktur halaman dan kontrak data siap. Pembuatan aset 3D dapat dimulai setelah komposisi hero direview pada Fase 2.

## Fase 0 — Tetapkan ruang lingkup dan keputusan awal

**Mulai dari** BRD, TSD, dan ketiga spesifikasi FE di atas.

- [x] Catat dua perjalanan utama yang akan diterima client. Calon peserta kursus memilih program, membandingkan paket, lalu menghubungi admin. Calon mentee membaca cakupan mentoring dan langsung menghubungi admin.
- [x] Petakan FR-01 sampai FR-11 ke section halaman. Tandai promo dan FAQ sebagai bersyarat. Tandai form inquiry sebagai ditunda sesuai keputusan MVP dengan tautan kontak.
- [x] Catat keputusan tentang single-page, stack, cara memperbarui konten, dan lingkungan preview. Next.js, React, dan TypeScript merupakan usulan awal TSD.
- [x] Identifikasi siapa yang menyediakan aset, memverifikasi harga dan kontak, serta menerima hasil UAT. Untuk keputusan terbuka, tuliskan pertanyaan dan dampaknya pada fase berikutnya.

**Hasil dan kriteria selesai** — Ringkasan ruang lingkup dan daftar keputusan tersedia. Tim dapat menunjukkan fitur yang masuk preview pertama dan siapa yang perlu menjawab setiap pertanyaan terbuka.

**Selesai.** [Hasil pelaksanaan Fase 0](fase0.md) memuat cakupan preview, pemetaan fitur, keputusan teknis, dan daftar pertanyaan beserta peran penjawab.

## Fase 1 — Siapkan data dan aset editorial

**Mulai setelah** ruang lingkup Fase 0 tersedia.

- [x] Susun daftar empat program. Pisahkan materi IELTS dan TOEFL, detail General English yang masih kosong, serta manfaat Scholarship Mentoring. Petakan benefit ke program atau paket yang berhak.
- [ ] Rekonsiliasi 11 paket di FE.md. Periksa nama, jumlah pertemuan, harga normal, nominal promo, dan periode. Untuk TOEFL Premium, mintakan konfirmasi tertulis atas harga draft Rp1.400.000 dan harga asal Rp1.500.000.
- [x] Inventarisasi logo, dua versi tagline, foto dan bio Ms. Nina, Ms. Farida, serta Ms. Erina. Catat izin publikasi dan klaim mana yang disetujui.
- [ ] Cocokkan akun Instagram, email, dan nomor WhatsApp dengan PIC. Kaitkan setiap item dengan sumber, status review, dan keputusan jika item belum siap.

**Hasil dan kriteria selesai** — Tersedia data preview untuk keempat layanan dan daftar konten yang boleh tampil ke publik. Tim dapat merancang mentoring tanpa nominal, profil tanpa klaim yang tertunda, serta kontak tanpa WhatsApp selama nomor belum terverifikasi.

**Hasil pelaksanaan:** [Inventaris editorial Fase 1](fase1.md). Sebelas paket dan kandidat kontak sudah dicocokkan dengan dokumen. Dua butir yang melibatkan konfirmasi PIC tetap terbuka. Data draft tersedia untuk preview Fase 2.

## Fase 2 — Review prototipe responsif

**Mulai setelah** data contoh Fase 1 tersedia.

- [x] Buat preview yang dapat diklik dari header hingga footer mengikuti urutan di desain.md. Tempatkan poster buku di hero dengan ruang tetap untuk versi 3D.
- [x] Buat contoh tampilan mobile dan desktop untuk empat kartu program, pilihan tab harga, kartu paket dengan teks panjang, serta CTA konsultasi mentoring.
- [ ] Uji alur dengan calon reviewer. Minta mereka menemukan jumlah pertemuan IELTS Premium dan menemukan kanal konsultasi mentoring. Catat titik saat mereka kesulitan.
- [ ] Tinjau urutan section, palet, tipografi, keterbacaan harga, dan komposisi poster. Terapkan koreksi navigasi sebelum komponen dipakai di seluruh halaman.

**Hasil dan kriteria selesai** — Preview dapat digunakan lewat sentuhan dan keyboard untuk kedua perjalanan utama. Tim memiliki keputusan visual atau catatan revisi spesifik untuk tiap bagian yang masih terbuka.

**Pelaksanaan 12 Desember 2026.** Prototipe di [preview lokal](preview/index.html) sudah menyediakan hero, empat kartu responsif, dan footer. Uji DOM dua alur lulus. Review visual pada ponsel dan sesi reviewer masih terbuka.

## Fase 3 — Siapkan aplikasi dan kontrak data

**Mulai dari** stack Fase 0, data Fase 1, dan struktur komponen Fase 2.

- [x] Siapkan aplikasi FE dengan perintah pengembangan, build statis, dan preview hasil build yang dapat diulang dari checkout bersih.
- [x] Buat tipe untuk program, paket, promo, benefit, tutor, kontak, dan FAQ opsional. Gunakan ID stabil untuk relasi dan simpan nominal IDR sebagai angka.
- [x] Validasi ID unik, relasi program–paket, jumlah pertemuan positif, serta harga dan periode promo. Saring konten publik sebelum menghasilkan aset produksi.
- [x] Periksa dengan dua contoh data salah, seperti paket tanpa program dan promo dengan tanggal akhir sebelum tanggal mulai. Pastikan pesan validasi menyebut item yang perlu diperbaiki.

**Hasil dan kriteria selesai** — Build preview berjalan dengan data contoh. Build produksi hanya membawa konten publik, dan kesalahan referensi data dapat ditemukan sebelum deployment.

**Pelaksanaan 12 Desember 2026.** Build preview dan publik berhasil diulang dari salinan sumber bersih dengan lockfile. Tujuh pengujian validator dan penyaringan lulus.

## Fase 4 — Bangun navigasi dan katalog program

**Mulai setelah** komponen dasar dan data Fase 3 siap.

- [x] Implementasikan hero dengan dua CTA, header, navigasi anchor, dan footer. Atur offset agar judul section terlihat setelah tautan diklik.
- [x] Render empat layanan dari sumber data yang sama. Arahkan kursus ke paket terkait dan mentoring ke manfaat, mentor bila tersedia, lalu kontak.
- [x] Tampilkan metode kelas, jadwal, dan benefit sesuai program. Aktifkan About atau FAQ ketika naskah resminya tersedia. Sesuaikan menu dengan section yang tampil.
- [ ] Periksa menu mobile dengan tap dan keyboard, penutupan dengan Escape, posisi fokus, serta tujuan semua anchor.

**Hasil dan kriteria selesai** — Dari hero, pengguna dapat menemukan empat layanan dan membuka tujuan setiap kartu. Seluruh tautan menu menuju section yang tersedia.

**Pelaksanaan 12 Desember 2026.** Navigasi, CTA, jalur mentoring, serta section bersyarat terimplementasi. Pemeriksaan DOM lulus untuk fragmen langsung, jumlah paket, target menu, dan fokus Escape. Uji sentuh pada perangkat nyata masih terbuka.

## Fase 5 — Implementasikan paket, harga, dan promo

**Mulai setelah** kontrak data Fase 3 tersedia.

- [ ] Kelompokkan pilihan menjadi General English dengan tiga paket, IELTS dengan empat paket, dan TOEFL dengan empat paket. Render hanya paket yang siap publikasi.
- [ ] Pada setiap kartu, tampilkan nama, pertemuan, harga final dalam Rupiah, benefit yang berlaku, dan CTA. Pertahankan fokus pada tab yang dipilih ketika isi berganti.
- [ ] Terapkan aturan promo dengan tanggal dan zona waktu bisnis yang disepakati. Pastikan halaman menampilkan harga yang sah setelah promo berakhir, termasuk ketika situs statis belum dibangun ulang.
- [ ] Uji sebelum mulai, saat mulai, saat berakhir, sesudah berakhir, dan ketika periode kosong. Jika harga final belum tersedia, arahkan pengunjung ke konsultasi.

**Hasil dan kriteria selesai** — Reviewer dapat mencocokkan setiap kartu dengan price list yang disahkan. Promo muncul hanya dalam periode sah. Mentoring dapat diakses tanpa melewati pemilih paket.

## Fase 6 — Hubungkan profil dan kontak resmi

**Mulai setelah** data Fase 3 tersedia. Gunakan keputusan publikasi Fase 1.

- [ ] Render nama, peran, foto, dan klaim sesuai izin per profil. Tinjau hasil ketika sebagian atau seluruh profil masih menunggu persetujuan.
- [ ] Gunakan satu konfigurasi untuk CTA hero, kartu paket, section kontak, dan footer. Uji tautan Instagram serta mailto. Aktifkan WhatsApp setelah nomor resmi dan tujuan percakapannya terverifikasi.
- [ ] Ikuti alur dari satu paket kursus dan satu layanan mentoring hingga kanal resmi terbuka. Periksa alamat tujuan di perangkat mobile dan desktop.

**Hasil dan kriteria selesai** — Pengunjung dapat menghubungi Ninz English melalui kanal yang aktif. PIC dapat mencocokkan setiap profil dan tujuan CTA dengan daftar konten publik.

## Fase 7 — Integrasikan animasi dan hero 3D

**Mulai dari** storyboard Fase 2. Integrasikan dengan hero Fase 4 setelah versi poster dapat diukur.

- [ ] Buat satu buku yang membuka dengan empat bentuk mewakili empat layanan. Ekspor poster dari pose akhir. Pilih React Three Fiber atau Spline berdasarkan prototipe, ukuran aset, dan kemudahan revisi.
- [ ] Muat scene terpisah dari judul dan CTA. Jalankan intro sekali sekitar 0,9–1,4 detik. Hentikan rendering saat scene diam, keluar viewport, atau tab tersembunyi.
- [ ] Terapkan transisi pendek pada kartu program, tab paket, dan CTA. Saat reduced motion aktif, tampilkan poster dan isi secara langsung. Gunakan poster juga saat WebGL gagal.
- [ ] Bandingkan 3D dan poster pada ponsel dan jaringan yang sama. Catat waktu muncul CTA, pergeseran layout, dan respons scroll.

**Hasil dan kriteria selesai** — Tersedia preview 3D dan poster pembanding. Pilihan untuk rilis tercatat berdasarkan hasil pengujian. Pengunjung tetap dapat memilih program dan membuka kontak ketika scene gagal dimuat.

## Fase 8 — QA integrasi dan UAT di staging

**Mulai setelah** hasil Fase 4–7 digabung dalam satu build preview.

| Pemeriksaan | Langkah dan hasil yang diperiksa | Acuan |
| --- | --- | --- |
| Identitas dan program | Telusuri empat layanan dari hero. Cocokkan tagline, materi, metode, dan benefit dengan naskah final. | AC-01–03, AC-10 / TC-01–03 |
| Harga dan promo | Bandingkan semua kartu dengan price list. Ulangi kasus batas tanggal Fase 5. | AC-04–05 / TC-04–05 |
| Tutor dan kontak | Cocokkan izin profil, buka tiap CTA, dan periksa tujuan aktual. | AC-06–07, AC-09 / TC-06–09 |
| Responsif dan aksesibilitas | Uji dari lebar 320 px hingga desktop, fokus keyboard, tab paket, alt text, kontras, overflow, dan reduced motion di browser sasaran. | AC-08–09 / TC-10 |
| Performa dan SEO | Ukur pemuatan dan interaksi. Periksa title, deskripsi, Open Graph, canonical, robots, dan sitemap sesuai lingkungan. | NFR-02, NFR-07, NFR-08 |

- [ ] Catat perangkat, browser, jaringan, versi build, hasil aktual, dan bukti untuk setiap temuan. Gunakan target usulan TSD saat mereview performa, yaitu LCP ≤ 2,5 detik, INP ≤ 200 ms, dan CLS ≤ 0,1. Catat pengukuran staging dan data lapangan sesuai sumbernya.
- [ ] Uji ulang kasus yang terdampak perbaikan. Tandai TC-11 sebagai bersyarat karena form inquiry berada di luar MVP saat ini.
- [ ] Minta PIC meninjau alur kursus dan mentoring di staging serta mengonfirmasi harga, kontak, dan versi hero untuk build yang akan dirilis.

**Hasil dan kriteria selesai** — Catatan UAT menunjuk build yang direview, status setiap temuan, bukti uji ulang, dan keputusan rilis PIC.

## Fase 9 — Rilis dan serah terima

**Mulai setelah** build mendapat persetujuan UAT, domain tersedia, dan tim memiliki akses deployment.

- [ ] Pasang build yang disetujui di domain resmi dengan HTTPS. Periksa canonical, robots, sitemap, dan gambar pratinjau menggunakan URL produksi.
- [ ] Dari ponsel, telusuri satu alur kursus dan satu alur mentoring hingga kontak. Cek harga, masa promo, aset tutor, hero, dan perilaku saat koneksi lambat.
- [ ] Simpan versi rilis, salinan aset, serta langkah memulihkan deployment terakhir yang telah diverifikasi. Catat siapa yang menangani masalah setelah rilis.
- [ ] Serahkan cara mengubah satu harga atau kontak melalui sumber data, memeriksanya di preview, meminta review PIC, lalu merilis perubahan.

**Hasil dan kriteria selesai** — URL produksi, hasil smoke test, versi rilis, dan prosedur pembaruan tersedia bagi pengelola. PIC mengetahui cara mengajukan koreksi konten serta menemukan versi yang dapat dipulihkan.

## Pembaruan implementasi Fase 5–9

Kode promo, detail profil, kontak, animasi Three.js, dan persiapan arsip rilis sudah ditambahkan. Delapan uji data dan uji Chrome pada tiga viewport lulus. Rincian hasil serta dependensi client yang masih terbuka tercatat pada [hasil implementasi gabungan](fase5-9.md#hasil-implementasi-12-desember-2026). UAT dan deployment publik masih menunggu konten final, domain, serta hosting.
