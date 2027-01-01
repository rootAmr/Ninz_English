# Rancangan Animasi Website Ninz English

**Status:** Usulan untuk desain dan implementasi  
**Acuan produk:** `FE.md` dan `desain.md`  
**Tujuan:** Membuat landing page terasa hidup sambil menjaga program, harga, dan CTA tetap mudah dibaca.

## 1. Konsep utama

Gunakan **satu scene 3D di area hero** sebagai identitas visual: buku belajar terbuka dengan empat bentuk/kartu kecil yang mengelilinginya. Empat bentuk merepresentasikan General English, IELTS, TOEFL, dan Scholarship Mentoring. Nama program tetap ditulis sebagai teks HTML biasa di halaman; objek 3D hanya ilustrasi, bukan tempat menyimpan informasi penting.

Gerak awal berupa buku membuka perlahan dan empat bentuk menemukan posisinya, lalu berhenti. Setelah itu scene merespons gerak pointer secara halus pada desktop atau drag singkat jika interaksi tersebut terbukti nyaman di mobile. Tidak ada putaran terus-menerus. Komposisi memakai biru, turquoise, putih, dan sedikit kuning sesuai arah desain yang masih menunggu persetujuan client. Bentuk tidak boleh menyerupai logo atau materi resmi yang belum disetujui.

**Alternatif visual jika 3D tidak layak:** gunakan ilustrasi statis dari pose akhir scene, dengan sedikit animasi CSS pada elemen dekoratif. Semua konten dan CTA tetap tersedia.

## 2. Peta animasi per bagian

| Bagian | Gerak yang diusulkan | Pemicu | Durasi awal | Prioritas |
| --- | --- | --- | --- | --- |
| Hero 3D | Buku membuka, empat bentuk masuk ke posisi akhir; pointer tilt kecil | Saat scene siap, sekali | 900–1400 ms | Utama, bersyarat performa |
| Judul dan CTA hero | Fade + naik 8–16 px secara berurutan | Saat halaman siap, sekali | 350–650 ms | Utama |
| Navigasi anchor | Scroll halus ke section | Klik/tap | Sesuai jarak; tanpa efek pada reduced motion | Pendukung |
| Kartu program | Fade + naik 12 px; hover mengangkat 2–4 px | Masuk viewport sekali; hover/fokus | 250–450 ms | Pendukung |
| Tab paket | Indikator berpindah, isi paket berganti dengan fade pendek | Pilih tab | 150–250 ms | Pendukung |
| Kartu paket | Border/bayangan berubah saat hover/fokus | Hover/fokus | 150–200 ms | Pendukung |
| Profil tutor | Fade masuk, foto tetap diam | Masuk viewport sekali | 300–450 ms | Opsional |
| CTA kontak | Perubahan warna dan posisi panah kecil | Hover/fokus | 150–200 ms | Pendukung |

Durasi tersebut adalah nilai awal desain, bukan hasil pengujian. Hindari animasi pada angka harga, jumlah pertemuan, dan klaim tutor. Informasi itu harus dapat dibaca segera dan tidak berubah sendiri.

## 3. Storyboard hero 3D

1. **Sebelum interaksi:** judul, deskripsi, dan CTA langsung tersedia dalam HTML. Area visual menampilkan poster statis dengan ukuran tetap sehingga layout tidak bergeser.
2. **Scene siap:** poster berganti ke kanvas 3D tanpa lompatan layout. Buku membuka dari posisi sedikit tertutup. Empat bentuk bergerak ke susunan akhir dengan jarak yang tidak menutupi teks.
3. **Keadaan akhir:** scene diam. Gerak pointer hanya mengubah sudut beberapa derajat; lepas pointer mengembalikan pose secara lembut.
4. **Saat section keluar viewport atau tab browser tersembunyi:** hentikan rendering/animasi yang tidak perlu.
5. **Jika WebGL gagal, perangkat lambat, atau reduced motion aktif:** pertahankan poster statis dan tidak tampilkan error ke pengunjung.

Objek 3D tidak menerima fokus keyboard karena sifatnya dekoratif. Jika kelak objek dipakai sebagai navigasi, seluruh fungsi tersebut harus tersedia juga melalui tombol HTML yang dapat dioperasikan keyboard.

## 4. Pilihan implementasi

| Kebutuhan | Pilihan awal | Alasan dan batas |
| --- | --- | --- |
| Hover, fade, transisi tombol, reveal sederhana | CSS transitions/animations | Cukup untuk gerak berbasis `transform` dan `opacity`; ringan untuk MVP. [Panduan performa web.dev](https://web.dev/articles/animations-and-performance) menyarankan properti ini untuk animasi yang lebih efisien. |
| Orkestrasi React yang lebih rumit | Motion for React, hanya bila diperlukan | Menyediakan animasi masuk/keluar dan hook reduced motion. Hindari menambah dependensi jika CSS sudah memenuhi kebutuhan. [Dokumentasi Motion](https://motion.dev/docs/react-use-reduced-motion). |
| Scene 3D yang dikodekan sendiri | Three.js + React Three Fiber, setelah stack React dipilih | Kontrol penuh atas objek dan rendering. Versi React Three Fiber harus cocok dengan versi React; dokumentasi juga menyediakan `frameloop="demand"` untuk scene yang tidak terus bergerak. [Dokumentasi R3F](https://r3f.docs.pmnd.rs/getting-started/introduction), [panduan performa](https://r3f.docs.pmnd.rs/advanced/scaling-performance). |
| Scene 3D yang dibuat secara visual | Spline, jika tim desain memilih workflow tersebut | Dapat diekspor untuk React/Next.js; optimasi objek, material, dan ukuran scene tetap wajib. Pilih setelah prototipe diuji pada perangkat sasaran. [Ekspor web Spline](https://docs.spline.design/exporting-your-scene/web/exporting-as-code), [optimasi Spline](https://docs.spline.design/exporting-your-scene/how-to-optimize-your-scene). |

**Rekomendasi awal:** implementasikan animasi UI dengan CSS. Buat prototipe hero 3D terpisah, lalu pilih React Three Fiber atau Spline berdasarkan kemampuan tim, ukuran aset, kemudahan revisi, dan hasil uji mobile. Dokumen ini tidak menetapkan library sebagai keputusan final karena stack frontend pada TSD masih berupa usulan.

## 5. Aturan performa

- Muat konten hero, judul, dan CTA terlebih dahulu. Scene 3D tidak boleh menahan halaman sampai asetnya selesai.
- Sediakan poster statis dengan dimensi yang sama seperti kanvas. Muat runtime 3D secara terpisah dan tampilkan hanya setelah siap.
- Gunakan satu scene 3D pada halaman. Minimalkan mesh, material, tekstur, pencahayaan dinamis, dan efek pascaproses; ukur hasilnya pada perangkat nyata.
- Batasi resolusi render pada layar beresolusi tinggi jika biaya GPU meningkat. Scene yang berhenti dapat memakai rendering saat ada perubahan, bukan frame terus-menerus. [Panduan performa R3F](https://r3f.docs.pmnd.rs/advanced/scaling-performance).
- Animasi elemen HTML terutama memakai `transform` dan `opacity`; hindari animasi `width`, `height`, atau posisi layout yang sering memicu perubahan tata letak. [web.dev](https://web.dev/articles/animations-and-performance).
- Jika 3D membuat scroll tersendat, CTA terlambat muncul, atau target performa yang disepakati gagal, gunakan poster statis sebagai versi produksi sampai scene dioptimalkan.

Target LCP ≤ 2,5 detik, INP ≤ 200 ms, dan CLS ≤ 0,1 tercantum sebagai **usulan** dalam TSD, belum sebagai komitmen yang disetujui. Pengujian harus mencatat perangkat, jaringan, dan kondisi pengukuran.

## 6. Aksesibilitas dan kontrol gerak

- Hormati `prefers-reduced-motion`: tampilkan poster statis untuk 3D; matikan parallax, tilt, scroll halus, dan reveal bergerak. Konten langsung terlihat. [Panduan web.dev](https://web.dev/learn/accessibility/motion), [Motion](https://motion.dev/docs/react-use-reduced-motion).
- Gerak otomatis yang bertahan lebih dari lima detik di samping konten lain membutuhkan kontrol jeda/berhenti/sembunyi menurut WCAG 2.2. Karena itu konsep hero ini berhenti setelah intro singkat. Jika nanti dibuat looping, sediakan tombol jeda yang jelas. [WCAG 2.2 Pause Stop Hide](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide).
- Hindari kilatan cepat, strobo, guncangan, dan parallax besar. Animasi tidak boleh menghalangi fokus keyboard atau pembacaan teks.
- Poster/kanvas dekoratif memakai alt kosong atau disembunyikan dari pembaca layar; makna empat program tetap ada pada heading dan kartu HTML.
- Jangan memindahkan fokus atau mengubah tab paket secara otomatis. Kontrol gerak, jika ada, harus memiliki label yang dapat dimengerti.

Contoh prinsip CSS:

```css
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  .reveal, .floating, .hero-visual { animation: none; transition: none; }
}
```

Implementasi akhir tetap perlu menguji bahwa semua konten terlihat tanpa menunggu class animasi selesai.

## 7. Pengujian dan keputusan rilis

1. Uji hero dengan dan tanpa WebGL, JavaScript lambat, serta koneksi lambat: judul, program, dan CTA tetap tersedia.
2. Uji desktop, tablet, dan ponsel kelas menengah yang menjadi sasaran; catat frame yang tersendat, penggunaan memori, serta dampak pada scroll dan interaksi.
3. Uji `prefers-reduced-motion`: poster muncul, reveal tidak menyembunyikan konten, dan scroll tidak dianimasikan.
4. Uji keyboard dan pembaca layar: scene dekoratif tidak menambah fokus, tab paket dan CTA tetap dapat dipakai.
5. Pastikan scene tidak menutupi teks pada semua viewport dan tidak menyebabkan layout bergeser.
6. Bandingkan halaman dengan 3D aktif dan poster statis terhadap target performa yang disepakati. Jika hasil 3D tidak memadai, rilis dengan poster statis.
7. Minta client menyetujui gaya objek, warna, dan gerak sebelum visual 3D dijadikan identitas final.

## 8. Urutan pengerjaan

1. Buat storyboard dan poster statis hero.
2. Bangun animasi UI dasar dengan CSS dan keadaan reduced motion.
3. Buat prototipe 3D satu scene dengan pose akhir yang cocok dengan poster.
4. Integrasikan scene secara terpisah dari konten utama.
5. Uji performa, aksesibilitas, dan responsif; optimalkan atau pakai poster statis.

Riset teknis di atas adalah dasar memilih cara implementasi. Angka durasi, konsep buku 3D, dan pilihan library adalah usulan desain yang perlu diuji pada prototipe, bukan fakta dari BRD atau TSD.
