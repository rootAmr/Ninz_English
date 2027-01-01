# Spesifikasi Frontend Website Ninz English

**Status:** Draft untuk validasi client  
**Acuan:** `BRD_Ninz_English_v1.1.docx` dan `TSD_Ninz_English_v1.0.docx` (12 Desember 2026)  
**Sasaran:** Landing page publik yang menjelaskan layanan dan mengarahkan calon peserta ke kanal kontak resmi.

## 1. Keputusan ruang lingkup

MVP diusulkan sebagai website frontend dengan konten terstruktur dalam file data. Tidak diperlukan backend, database, akun pengguna, atau API khusus selama alur pendaftaran hanya melalui tautan kontak. Pilihan **Next.js + React + TypeScript**, bentuk **single-page**, hosting, serta pengelolaan konten melalui deployment masih merupakan usulan TSD dan perlu diputuskan sebelum implementasi dikunci.

Fitur berikut berada di luar MVP dasar: login/dashboard siswa, LMS, pembayaran online, booking jadwal, placement/mock test, upload essay atau dokumen, CMS/admin khusus, dan notifikasi otomatis. Inquiry form, FAQ, serta penanda promo adalah fitur bersyarat; jangan menganggapnya sudah disetujui.

## 2. Struktur halaman dan komponen

| Section | Isi minimum | Acuan |
| --- | --- | --- |
| Header dan navigasi | Identitas brand; tautan ke Home, About, Programs, Pricing, Tutors, Contact; menu mobile | FR-01 |
| Hero | Nama/tagline yang disetujui, ringkasan manfaat, CTA ke program atau kontak | FR-01 |
| About | Deskripsi resmi bisnis dan pendekatan belajar setelah client menyetujui naskah | FR-02 |
| Programs | Empat layanan: General English, IELTS Preparation, TOEFL Preparation, Scholarship Mentoring | FR-03, FR-04 |
| Pricing | Paket, jumlah pertemuan, harga final, benefit yang sudah dipetakan; promo hanya jika valid | FR-05, FR-10 |
| Tutors & Mentors | Profil, foto, peran, dan klaim yang mendapat izin publikasi | FR-06 |
| Contact dan footer | Instagram, email, dan WhatsApp setelah nomornya diverifikasi | FR-08 |

Gunakan navigasi anchor untuk rancangan single-page. Tiap section harus memiliki `id` yang stabil, heading semantik, dan posisi scroll yang tidak tertutup header. Komponen yang disarankan: `Header`, `Hero`, `ServiceCard`, `ProgramDetail`, `PackageCard`, `TutorCard`, `BenefitList`, `ContactCTA`, dan `Footer`. FAQ ditambahkan hanya jika jawaban resmi tersedia.

## 3. Konten program

| Program | Informasi yang tersedia | Jangan diisi tanpa konfirmasi |
| --- | --- | --- |
| General English | Kelas privat 1-on-1 via Zoom dan tiga paket | Level, silabus, materi rinci, durasi pertemuan |
| IELTS Preparation | Listening, Reading, Writing, Speaking; privat 1-on-1 via Zoom; jadwal fleksibel; poster menyebut 1 jam per meeting | Academic/General Training, target band, aturan booking |
| TOEFL Preparation | Listening, Reading, Grammar/Structure; privat 1-on-1 via Zoom; jadwal fleksibel; poster menyebut 1 jam per meeting | Jenis TOEFL, target skor, aturan booking |
| Scholarship Mentoring | Essay dan dokumen; materi, feedback, template, sesi 1-on-1, tracker/planner; Zoom dan jadwal by request | Harga, paket, jumlah sesi, batas revisi, cakupan beasiswa selain GKS |

Benefit kursus berupa e-module, report card/sertifikat, dan personalized consultant telah disebut client, tetapi penerapannya pada setiap paket belum pasti. Jangan menyalin benefit yang sama ke semua kartu paket sampai pemetaannya disetujui.

## 4. Data paket untuk review

Angka berikut berasal dari BRD v1.1 dan TSD v1.0. Simpan sebagai **data draft**, bukan price list produksi. Seluruh nominal dan ketersediaan paket harus disahkan client sebelum dipublikasikan.

| Program | Paket | Pertemuan | Harga draft | Harga normal yang disebut untuk promo |
| --- | --- | ---: | ---: | ---: |
| General English | Standard | 12 | Rp850.000 | — |
| General English | Premium | 20 | Rp1.350.000 | Rp1.500.000 |
| General English | Regular | 36 | Rp2.350.000 | — |
| IELTS | Standard | 12 | Rp1.000.000 | — |
| IELTS | Premium | 20 | Rp1.500.000 | Rp1.600.000 |
| IELTS | Regular | 36 | Rp2.600.000 | — |
| IELTS | Intensive | 73 | Rp5.500.000 | — |
| TOEFL | Standard | 12 | Rp900.000 | — |
| TOEFL | Premium | 20 | Rp1.400.000 | Rp1.500.000 |
| TOEFL | Regular | 36 | Rp2.500.000 | — |
| TOEFL | Intensive | 73 | Rp5.400.000 | — |

Harga TOEFL Premium Rp1.400.000 mengikuti keterangan tertulis terbaru dalam BRD; materi visual sebelumnya berbeda. Tidak ada harga Scholarship Mentoring. Untuk paket dengan harga promo yang belum memiliki periode berlaku, tampilkan harga hanya setelah client menentukan nominal final dan cara penyajiannya; **jangan tampilkan label promo, harga dicoret, atau hitung promo aktif** tanpa periode yang disetujui.

## 5. Model data frontend

Satu sumber data dipakai untuk semua section agar nama, harga, dan jumlah pertemuan tidak berbeda. Bentuk berikut adalah usulan TSD, bukan skema yang sudah disahkan:

```ts
type Program = {
  id: string;
  slug: string;
  name: string;
  description?: string;
  skills?: string[];
  deliveryMode?: string;
  scheduleText?: string;
  publicationApproved: boolean;
};

type Package = {
  id: string;
  programId: string;
  name: string;
  meetingCount: number;
  meetingDurationMinutes?: number;
  priceAmount?: number;
  currency: "IDR";
  publicationApproved: boolean;
};

type Promotion = {
  packageId: string;
  originalPriceAmount: number;
  promoPriceAmount: number;
  startDate: string;
  endDate: string;
  publicationApproved: boolean;
};

type Tutor = {
  id: string;
  displayName: string;
  role: string;
  bio?: string;
  imageAsset?: string;
  achievements?: string[];
  publicationApproved: boolean;
};

type Contact = {
  instagramUrl?: string;
  email?: string;
  whatsappNumber?: string;
  whatsappVerified: boolean;
};
```

Validasi data saat build: ID dan slug unik; setiap paket mengacu pada program yang ada; jumlah pertemuan bilangan bulat positif; harga dalam angka IDR positif; promo hanya sah jika harga promo tidak melebihi harga normal, tanggal lengkap, dan disetujui. Field `publicationApproved` adalah pagar editorial internal, bukan bukti persetujuan client dengan sendirinya. Jangan memasukkan data pribadi atau rahasia ke berkas frontend.

## 6. Aturan tampilan dan CTA

- Konten yang belum disetujui tidak ditampilkan sebagai fakta final. Gunakan teks netral atau sembunyikan blok yang belum memiliki isi sah.
- Profil Ms. Nina, Ms. Farida, dan Ms. Erina, termasuk skor, pengalaman, pendidikan, status awardee, dan klaim 14 mentee, hanya tampil setelah ejaan, akurasi, foto, dan izin publikasi disetujui.
- Instagram mengarah ke akun resmi `@ninzenglish`; email menggunakan `mailto:ninzenglish@gmail.com`. Keduanya tetap perlu diuji saat UAT.
- CTA WhatsApp tidak muncul/aktif sampai satu nomor resmi diverifikasi dan tautan `wa.me` diuji.
- Scholarship Mentoring dapat memiliki CTA konsultasi, tetapi tanpa harga atau pilihan paket yang belum tersedia.
- Jika promo disetujui, cek periode terhadap tanggal yang disepakati dan tampilkan harga normal, harga promo, serta masa berlaku secara jelas.
- Form inquiry baru dirancang setelah keputusan mengenai field, penerima, penyimpanan, retensi, consent, dan tindak lanjut dibuat. Form tidak boleh sekadar menampung data di browser tanpa alur penanganan.

## 7. Kualitas frontend

| Area | Kriteria implementasi dan pemeriksaan |
| --- | --- |
| Responsif | Mobile, tablet, dan desktop; tidak ada overflow horizontal atau konten terpotong. Breakpoint usulan TSD: `<768px`, `768–1023px`, `>=1024px`. |
| Aksesibilitas | HTML semantik, urutan heading benar, navigasi keyboard, fokus terlihat, alt text foto, nama tombol jelas, kontras memadai. WCAG 2.2 AA adalah target usulan. |
| Performa | Optimasi gambar/font dan muat hanya aset yang perlu. Target usulan TSD: LCP ≤ 2,5 dtk, INP ≤ 200 ms, CLS ≤ 0,1 dalam kondisi uji yang disepakati. |
| SEO | Title, meta description, canonical, Open Graph dasar, `sitemap.xml`, `robots.txt`, dan heading yang menggambarkan isi. |
| Keamanan | Situs melalui HTTPS; tautan eksternal menuju tujuan resmi; tidak ada secret dalam bundle frontend. |
| Kompatibilitas | Uji Chrome, Safari, Firefox, Edge modern dan perangkat Android/iOS yang disepakati. |

## 8. Verifikasi dan kriteria penerimaan

1. Empat layanan tampil dan tiap program hanya memuat informasi yang disetujui (AC-02, AC-03).
2. Paket, pertemuan, dan harga cocok dengan price list final; promo hanya tampil pada periode yang disahkan (AC-04, AC-05).
3. Profil dan klaim tutor/mentor cocok dengan materi final serta izin publikasi (AC-06).
4. Instagram, email, dan WhatsApp yang ditampilkan membuka tujuan resmi; WhatsApp tidak ada sebelum verifikasi (AC-07, AC-09).
5. Navigasi anchor, menu mobile, dan CTA berfungsi; halaman dapat dipakai pada mobile dan desktop (AC-08, AC-09).
6. Tidak ada harga, benefit, kredensial, atau kebijakan yang bertentangan dengan keputusan client (AC-10).
7. Jalankan pemeriksaan build/typecheck dan review visual pada viewport mobile, tablet, desktop serta browser utama sebelum UAT.

## 9. Keputusan yang harus ditutup sebelum rilis

| Keputusan | Pengaruh pada FE |
| --- | --- |
| Persetujuan BRD, tujuan website, dan konten resmi | Menentukan naskah hero, about, urutan section, dan CTA utama. |
| Stack, single-page atau multi-page, hosting/domain | Menentukan routing, build, dan deployment. |
| Daftar harga final serta tanggal promo | Menentukan data pricing dan status promo. |
| Nomor WhatsApp resmi | Menentukan CTA WhatsApp. |
| Rincian General English, jenis IELTS/TOEFL, benefit per paket | Menentukan detail program dan kartu paket. |
| Profil/foto tutor dan izin publikasi | Menentukan konten Tutors & Mentors. |
| Inquiry form, CMS, FAQ, testimoni | Menentukan apakah ada pekerjaan tambahan di luar MVP CTA-only. |
| PIC approval dan proses UAT | Menentukan siapa yang menyahkan konten dan rilis. |

## 10. Urutan kerja yang disarankan

1. Kunci keputusan MVP dan data konten yang boleh tampil.
2. Susun desain responsif dan struktur data terpusat.
3. Implementasikan section serta CTA yang telah diverifikasi.
4. Cocokkan seluruh konten terhadap daftar final client.
5. Jalankan pemeriksaan fungsi, responsif, aksesibilitas dasar, SEO, dan tautan.
6. Lakukan UAT di preview, catat perubahan, lalu rilis setelah persetujuan.

Dokumen ini merupakan rancangan FE dari dua dokumen sumber yang masih berstatus draft. Persetujuan client atas ruang lingkup dan konten tetap diperlukan sebelum informasi dipublikasikan.
