# Desain UI UX Website Ninz English

**Status:** Usulan desain untuk review client  
**Acuan:** `FE.md`, `BRD_Ninz_English_v1.1.docx`, dan `TSD_Ninz_English_v1.0.docx`  
**Produk:** Landing page publik yang membantu pengunjung mengenali program, membandingkan paket, lalu menghubungi Ninz English.

## 1. Arah desain

Pengalaman utama harus ringkas dan mudah dipakai dari ponsel. Pengunjung seharusnya dapat memahami empat layanan, menemukan jumlah pertemuan dan harga yang disetujui, lalu memilih kanal kontak tanpa harus membuat akun. Desain menempatkan program dan paket sebagai isi utama; profil tutor membantu pengunjung menilai siapa yang akan mendampingi mereka.

Materi promosi menunjukkan warna biru, turquoise, putih, dan aksen kuning. Palet, tipografi, naskah, dan aset di bawah adalah **usulan**, bukan identitas final. Client perlu menyetujui logo, warna, foto, konten, dan izin publikasi sebelum rilis.

## 2. Struktur informasi dan alur pengguna

Urutan section untuk versi satu halaman:

1. **Header** — logo/nama, navigasi, CTA kontak.
2. **Hero** — pesan utama, ringkasan kelas privat via Zoom, CTA “Lihat Program” dan “Hubungi Kami”.
3. **Program** — empat kartu layanan dan ringkasan materi yang sudah tersedia.
4. **Cara Belajar dan Benefit** — 1-on-1 via Zoom, jadwal fleksibel, dan benefit yang telah disahkan.
5. **Paket dan Harga** — pilihan program, kartu paket, jumlah pertemuan, harga final, CTA konsultasi.
6. **Tutor dan Mentor** — profil yang telah disetujui untuk publikasi.
7. **Tentang Ninz English** — deskripsi resmi bisnis setelah tersedia.
8. **Kontak** — Instagram, email, dan WhatsApp setelah verifikasi.
9. **Footer** — navigasi ringkas, kontak resmi, dan informasi hak cipta.

Alur utama: **Hero → Program → Paket → Kontak**. Alur Scholarship Mentoring: **Program → manfaat mentoring → mentor → kontak**, tanpa kartu harga sampai data paket tersedia. Section yang belum memiliki konten resmi dapat disembunyikan sementara; jangan mengisi dengan klaim baru.

### Sketsa tata letak

```text
DESKTOP
┌──────────────────────────────────────────────────────────────────┐
│ Logo                 Program  Harga  Tutor  Tentang   [Kontak]   │
├──────────────────────────────────────────────────────────────────┤
│ Judul utama + deskripsi + CTA        Ilustrasi/foto disetujui    │
├──────────────────────────────────────────────────────────────────┤
│                          4 kartu program                        │
├──────────────────────────────────────────────────────────────────┤
│ Benefit dan cara belajar                                         │
├──────────────────────────────────────────────────────────────────┤
│ Tab program             kartu paket berdampingan                │
├──────────────────────────────────────────────────────────────────┤
│ Profil tutor/mentor   →   Tentang   →   Kontak   →   Footer      │
└──────────────────────────────────────────────────────────────────┘

MOBILE
┌────────────────────────────┐
│ Logo                 Menu   │
├────────────────────────────┤
│ Judul + deskripsi           │
│ [Lihat Program] [Kontak]    │
│ Visual disetujui            │
├────────────────────────────┤
│ Kartu program ditumpuk      │
│ Benefit                    │
│ Pilihan program + paket    │
│ Tutor → Tentang → Kontak    │
└────────────────────────────┘
```

Sketsa ini menunjukkan hierarki konten, bukan desain visual final.

## 3. Sistem visual usulan

| Token | Nilai usulan | Pemakaian |
| --- | --- | --- |
| `color.primary` | `#176B9A` | Heading, tombol utama, tautan penting |
| `color.secondary` | `#14A6B5` | Sorotan section, ikon, elemen pendukung |
| `color.accent` | `#F4D83D` | Aksen kecil; jangan dipakai sebagai warna teks di atas putih |
| `color.surface` | `#FFFFFF` | Kartu dan latar utama |
| `color.surfaceAlt` | `#F3F8FB` | Pemisah section |
| `color.text` | `#1F2937` | Teks isi |
| `color.heading` | `#123B66` | Heading |

Gunakan Poppins untuk heading dan Inter atau Aptos untuk isi **jika** font dan brand guideline disetujui. Siapkan fallback sistem. Usulan skala: judul hero 36–48 px desktop / 30–36 px mobile; heading section 28–36 px desktop / 24–28 px mobile; isi 16–18 px; label 14–16 px. Line-height isi sekitar 1,5–1,7. Semua angka adalah titik awal yang diuji pada desain aktual.

Gunakan ruang konsisten: sistem kelipatan 4 atau 8 px, lebar konten desktop sekitar 1120–1200 px, padding tepi mobile minimal 20 px, dan jarak antarsection sekitar 64–96 px desktop / 48–64 px mobile. Kartu memakai sudut membulat sedang, border halus atau bayangan ringan, serta tinggi yang mengikuti isi. Hindari dekorasi yang mengaburkan jumlah meeting, harga, dan CTA.

## 4. Detail komponen

| Komponen | Tampilan dan perilaku |
| --- | --- |
| Header | Logo/nama di kiri; tautan anchor dan tombol kontak di kanan. Pada mobile, menu dibuka melalui tombol berlabel jelas, dapat ditutup dengan Escape, dan fokus tetap mudah diikuti. |
| Hero | Satu `h1`, paragraf singkat, dua CTA dengan prioritas visual berbeda. Visual hanya memakai aset berizin; tanpa aset, gunakan komposisi tipografi dan bentuk sederhana. |
| Kartu program | Nama program, ringkasan materi yang telah diketahui, dan tautan ke detail/paket. Empat kartu: General English, IELTS, TOEFL, Scholarship Mentoring. |
| Benefit | Ikon sederhana dan teks singkat. Benefit umum hanya ditampilkan jika cakupan per paket sudah dikonfirmasi; jika belum, tampilkan penjelasan yang tidak menjanjikan hal yang belum pasti. |
| Pilihan program | Tab atau segmented control yang mengganti kelompok paket. Semua pilihan dapat dioperasikan dengan keyboard; label program selalu terlihat. |
| Kartu paket | Nama paket, jumlah meeting, harga final, rincian benefit yang berlaku, dan CTA. Penekanan visual pada paket tertentu hanya jika client menetapkan paket unggulan. |
| Profil tutor | Foto dengan crop konsisten, nama, peran, bio pendek, klaim yang disetujui. Tanpa persetujuan foto/klaim, jangan gunakan placeholder yang menyerupai profil final. |
| Kontak | CTA per kanal dengan nama tujuan yang jelas. WhatsApp tidak ditampilkan sebelum nomor resmi diverifikasi. |
| Footer | Identitas, tautan section, dan kontak yang sama dengan section Kontak. |

### Keadaan konten dan interaksi

- **Harga belum disahkan:** jangan menerbitkan nominal draft dari BRD sebagai harga final. Preview internal boleh menandainya secara jelas untuk review.
- **Promo belum memiliki periode:** jangan tampilkan badge promo, harga coret, atau hitung diskon. Tampilkan hanya informasi harga yang telah diputuskan client.
- **Scholarship Mentoring:** tampilkan manfaat dan CTA konsultasi; tanpa nominal atau jumlah sesi.
- **WhatsApp belum diverifikasi:** hilangkan tombol WhatsApp; Instagram dan email dapat menjadi jalur kontak setelah tujuannya diuji.
- **Profil belum disetujui:** sembunyikan profil atau klaim yang belum diizinkan. Jangan membuat angka pencapaian atau testimoni pengganti.
- **Navigasi anchor:** scroll ke heading section dengan offset untuk header. Perubahan tab paket tidak boleh menggeser posisi halaman secara mengejutkan.
- **Hover, focus, active:** setiap tautan dan tombol memiliki umpan balik yang terlihat. Jangan mengandalkan warna saja untuk menyampaikan status.

## 5. Responsif

| Viewport usulan TSD | Tata letak |
| --- | --- |
| Mobile `<768px` | Satu kolom; menu mobile; kartu program dan paket bertumpuk; tombol selebar ruang yang nyaman disentuh. |
| Tablet `768–1023px` | Dua kolom bila teks tetap terbaca; navigasi disederhanakan; paket boleh tetap bertumpuk jika kontennya panjang. |
| Desktop `>=1024px` | Navigasi penuh; hero dua kolom; program dan paket dalam grid yang memudahkan perbandingan. |

Uji lebar 320 px sampai desktop lebar, orientasi portrait/landscape, panjang nama paket, dan teks yang membungkus. Hindari overflow horizontal. Gambar tidak boleh membuat layout bergeser saat dimuat; tetapkan rasio dan dimensi tempatnya.

## 6. Aksesibilitas dan kualitas pengalaman

- Satu `h1` per halaman, heading section berurutan, dan landmark `header`, `main`, `nav`, `footer`.
- Navigasi, tab, serta menu dapat digunakan tanpa mouse; fokus terlihat jelas.
- Target sentuh tombol cukup besar dan memiliki jarak antarelemen yang nyaman.
- Foto memiliki alt text yang menggambarkan perannya; gambar dekoratif memakai alt kosong.
- Kontras warna diperiksa pada kombinasi final, termasuk teks tombol dan badge.
- Gunakan teks tombol yang menyebut tindakan, misalnya “Lihat Paket IELTS” atau “Kirim Email”, bukan “Klik di sini”.
- Hormati preferensi reduced motion; animasi hanya membantu orientasi dan tidak menghalangi pembacaan.
- Harga ditulis dengan format Rupiah yang konsisten; jumlah pertemuan selalu terlihat bersama nama paket.

## 7. Kebutuhan aset dan naskah

| Kebutuhan | Status berdasarkan BRD/TSD |
| --- | --- |
| Logo resolusi tinggi/file sumber dan brand guideline | Belum tersedia/menunggu client. |
| Foto Ms. Nina, Ms. Farida, Ms. Erina serta izin publikasi | Perlu persetujuan. |
| Deskripsi resmi Ninz English dan naskah hero | Perlu persetujuan. |
| Detail General English, jenis IELTS/TOEFL, benefit per paket | Belum lengkap. |
| Daftar harga final dan tanggal promo | Perlu validasi. |
| Nomor WhatsApp resmi | Perlu verifikasi karena materi berbeda. |
| Testimoni, FAQ, success stories | Hanya dibuat jika konten dan izin tersedia. |

Tagline pada materi memiliki dua versi: “Better English, Brighter Future” dan “Your English Better Future”. Gunakan satu versi setelah client menetapkannya. Jangan mengarang kebijakan reschedule, refund, sertifikat, atau hasil belajar.

## 8. Review desain dan kriteria selesai

1. Desain mobile dan desktop menunjukkan empat layanan dan alur menuju kontak dengan jelas.
2. Pengunjung dapat membandingkan paket tanpa kehilangan konteks program, jumlah meeting, dan harga.
3. Semua konten yang tampak cocok dengan daftar final yang disetujui; harga promo dan klaim profil mengikuti aturan publikasi.
4. Menu, tab, CTA, dan fokus keyboard memiliki keadaan desain yang lengkap.
5. Teks, tombol, dan gambar tetap terbaca pada mobile, tablet, dan desktop tanpa overflow.
6. Warna, tipografi, logo, foto, naskah, serta kanal kontak mendapat review client sebelum implementasi produksi.

Desain ini dapat dipakai untuk membuat wireframe dan mockup. Persetujuan visual tidak menggantikan persetujuan terhadap harga, klaim tutor, benefit, dan kontak resmi.
