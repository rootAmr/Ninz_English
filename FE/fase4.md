# Fase 4 — Navigasi dan katalog program Ninz English

**Status dokumen** — Panduan implementasi. Fase ini menghubungkan hero, katalog empat layanan, detail program, dan kontak. Hasil yang dituju adalah dua perjalanan yang bisa diselesaikan lewat sentuhan maupun keyboard. Calon peserta kursus menemukan paket untuk program pilihannya. Calon mentee menemukan cakupan pendampingan dan jalur konsultasi.

**Hasil implementasi 12 Desember 2026.** Navigasi, CTA, jalur mentoring, serta section bersyarat terimplementasi. Pemeriksaan DOM lulus untuk fragmen langsung, jumlah paket, target menu, dan fokus Escape. Uji sentuh pada perangkat nyata masih terbuka.

## Titik awal dan dependensi

[Preview lokal](preview/index.html) sudah memiliki tautan Program dan Kontak, satu CTA hero, empat tombol pemilih layanan, serta panel yang menampilkan paket atau manfaat mentoring. Di [komponen React](src/app.jsx), program awal masih dipilih melalui nama dan jenis panel ditentukan dari jumlah paket. Footer dan menu mobile yang bisa dibuka serta ditutup masih perlu dibuat.

Gunakan ID dan data hasil seleksi dari [kontrak Fase 3](fase3.md) setelah implementasinya tersedia. Selama review internal, empat layanan dan data draft mengikuti [inventaris Fase 1](fase1.md). Pastikan perubahan navigasi mempertahankan dua alur yang dirumuskan di [Fase 0](fase0.md).

## Langkah implementasi

1. **Satukan tujuan header, hero, dan footer.** Pertahankan anchor yang sudah digunakan, yaitu `#awal`, `#program`, dan `#kontak`. Tambahkan CTA sekunder “Hubungi kami” di samping “Lihat program” saat kontak tersedia. Gunakan daftar section yang sama untuk menyusun menu dan footer. Setiap tautan harus memiliki satu target yang tampil. Sesuaikan offset dengan tinggi header agar judul tujuan tetap terlihat.
2. **Sajikan empat layanan dalam katalog.** Gunakan kartu program sesuai rancangan desain, dengan nama, ringkasan, dan satu tindakan yang menyebut tujuan. Ambil kartu dan detail dari data program yang sama. Jika kartu mengubah panel di tempat, gunakan tombol. Jika kartu mengarahkan pengguna ke section, gunakan tautan dengan tujuan yang bisa dibuka langsung. Setelah memilih, pengguna harus dapat mengenali program aktif dan menemukan detailnya.
3. **Tampilkan detail berdasarkan jenis layanan.** Gunakan relasi atau penanda layanan yang eksplisit untuk mentoring. Kursus dengan daftar paket kosong tetap memiliki detail kursus dan jalur konsultasi. Render metode, jadwal, serta benefit ketika field terkait tersedia. Bagian harga membaca program aktif yang sama agar pilihan IELTS selalu membuka paket IELTS.
4. **Tangani section bersyarat.** Tampilkan Tentang ketika naskah tersedia, FAQ ketika ada jawaban resmi, dan tautan mentor ketika profil terkait siap ditampilkan. Jika suatu section dihilangkan, hilangkan pula rujukannya dari header, kartu, dan footer. Saat daftar program publik kosong, pertahankan tujuan navigasi lain yang tersedia dan hindari pemilihan ID program yang sudah tersaring.
5. **Lengkapi interaksi mobile.** Gunakan tombol menu dengan nama yang jelas, `aria-expanded`, dan `aria-controls`. Saat menu tertutup, tautannya keluar dari urutan Tab. Escape menutup menu dan mengembalikan fokus ke tombol pembuka. Saat pengguna memilih tautan, tutup menu, tampilkan heading tujuan, dan lanjutkan urutan keyboard dari section tersebut. Hormati preferensi pengurangan gerak saat berpindah anchor.

## Tujuan tiap kartu

| Layanan | Informasi yang dicari | Tindakan dari detail |
| --- | --- | --- |
| General English | Metode privat via Zoom, jadwal fleksibel, dan paket yang tersedia | Buka paket General English atau konsultasi melalui Kontak. |
| IELTS Preparation | Listening, Reading, Writing, dan Speaking | Buka paket IELTS. Pada preview, Premium menampilkan 20 pertemuan. |
| TOEFL Preparation | Listening, Reading, dan Grammar/Structure | Buka paket TOEFL dan pertahankan pilihan saat membaca detail. |
| Scholarship Mentoring | Pendampingan essay dan dokumen, metode Zoom, serta jadwal sesuai permintaan | Tinjau manfaat, buka profil mentor bila tersedia, lalu menuju Kontak langsung. |

Harga dan periode promo dirinci pada Fase 5. Profil serta tujuan kanal kontak diverifikasi pada Fase 6. Pekerjaan Fase 4 memastikan setiap tindakan mencapai tempat yang tepat dengan data yang tersedia pada mode preview atau publik.

## Pemeriksaan penerimaan

| Skenario | Cara memeriksa | Hasil yang diharapkan |
| --- | --- | --- |
| Dua CTA hero | Aktifkan masing-masing melalui mouse dan keyboard | Pengunjung mencapai katalog atau kontak sesuai label. Heading tujuan terlihat. |
| Tiga kursus | Buka General English, IELTS, lalu TOEFL secara bergantian | Nama, materi, dan paket berubah bersama. Pada data preview jumlah paket berturut-turut 3, 4, dan 4. |
| Mentoring | Mulai dari hero, pilih mentoring, lalu cari bantuan essay | Manfaat terbaca dan CTA mencapai kontak meskipun harga dan profil mentor belum tersedia. |
| Konten terbatas | Uji dengan FAQ kosong, About kosong, satu kursus tanpa paket, dan daftar program publik kosong | Section dan menu konsisten. Halaman tetap dapat dibuka dan setiap CTA yang tampil memiliki tujuan. |
| Navigasi ponsel | Pada lebar 320 px dan satu ponsel sasaran, buka menu, pilih program, kembali ke menu, lalu tekan Escape dengan keyboard | Halaman dapat digunakan tanpa gulir horizontal. Menu, indikator terbuka, dan fokus mengikuti tindakan. |
| Keyboard dan tautan langsung | Gunakan Tab, Shift+Tab, Enter serta Space pada tombol. Buka ulang halaman dengan fragmen program atau kontak. | Urutan fokus mengikuti urutan baca. Anchor yang tersedia membawa pengguna ke section yang benar, termasuk sesudah render awal React. |

## Kriteria selesai dan serah terima

Simpan versi preview, perangkat atau viewport, hasil aktual untuk tiap skenario, serta bukti uji ulang jika ada perbaikan. Fase 4 selesai ketika keempat tujuan kartu berfungsi pada preview, kedua perjalanan utama dapat diselesaikan dengan sentuhan dan keyboard, serta header dan footer hanya menautkan section yang tampil. Serahkan ID program aktif dan tujuan detail paket ke Fase 5, serta tujuan konsultasi dan relasi mentor ke Fase 6.

Rujukan tambahan tersedia pada [rencana pengembangan](fasepengembangan.md), [spesifikasi frontend](FE.md), [desain halaman](desain.md), dan [panduan review Fase 2](fase2.md).
