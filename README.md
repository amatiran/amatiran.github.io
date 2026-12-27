# Amatiran.net

Situs artikel teknologi berbahasa Indonesia. Proyek ini berdiri sendiri. Tema Blowfish, ilustrasi, dan font Plus Jakarta Sans sudah disertakan. Proyek ini diuji dengan Hugo v0.172.0.

## Menjalankan situs

Di PowerShell, jalankan perintah berikut.

```powershell
Set-Location ~/Projects/GitHub/amatiran.github.io
hugo server
```

Buka [localhost:1313](http://localhost:1313/). Gunakan `hugo server -D` untuk menyertakan draf. Kotak bertuliskan “Iklan” di halaman artikel adalah simulasi lokal. Untuk menyembunyikannya, ubah `preview` di `config/development/params.toml` menjadi `false`.

## Mengelola artikel

- Simpan artikel di `content/artikel/<slug>.md`. Jalankan `hugo new content artikel/judul-baru.md` dan isi judul, deskripsi, tanggal, dan topik sebelum mengubah `draft` menjadi `false`. Pertahankan `aliases` yang sudah ada agar tautan lama tetap berfungsi.
- Beranda menampilkan tanggal editorial `date` dari yang terbaru. Untuk 24 artikel awal, tanggal editorial disusun ulang sebagai urutan arsip. `publishDate` menyimpan tanggal terbit dari riwayat Git untuk RSS dan data terstruktur. Untuk artikel baru, cukup isi `date` sesuai tanggal terbit jika keduanya sama.
- Isi `topics` dengan ID dari kolom `topic` di berkas pengantar `content/artikel/<topik>/_index.md`, misalnya `topics: ["ipv4", "url-browser"]`. Topik pertama menentukan label utama dan warna. Semua topik dipakai untuk filter dan pencarian. Untuk seri bacaan, isi `seri` dengan ID topik tersebut dan atur urutannya lewat `weight`. Artikel tanpa seri tetap muncul dalam daftar topik. Pilih `coverArt` dari ID ilustrasi di `assets/illustrations.svg`. Pilihan utama beranda diatur lewat `homepage.featured` di `config/_default/params.toml`.
- Tautan penutup topik mesin pencari mengarah ke video lengkap. Untuk browser, IPv4, serta CCTV dan IoT, ganti tautan daftar video kanal di akhir artikel dan pengantar setelah URL resmi masing-masing tersedia.
- Untuk menyisipkan diagram, simpan SVG buatan sendiri di `assets/diagram/` lalu tambahkan `{{< ilustrasi "nama-berkas-tanpa-ekstensi" "Judul" "Keterangan yang menjelaskan isi gambar." >}}` di antara dua paragraf. Gunakan warna tema agar diagram terbaca di kedua mode. Setiap diagram memiliki tautan langsung `#ilustrasi-nama-berkas-tanpa-ekstensi`.
- Tata letak Amatiran ada di `layouts/`. Tampilan dan interaksi ada di `assets/css/custom.css` serta `assets/js/amatiran.js`. Jika memperbarui tema di `themes/blowfish/`, pertahankan favicon Amatiran dan periksa kembali navigasi, kedua tema warna, dan penempatan iklan.

Untuk artikel umum tentang Wi-Fi, bandwidth, atau koneksi internet, gunakan `topics: ["jaringan"]`. Gunakan `ipv4` bila alamat atau cara kerja IPv4 menjadi pokok bahasan. Contoh perintah yang memakai alamat IPv4 saja tidak menentukan topik artikel.

## Thumbnail Open Graph

Hugo membuat PNG 1200 × 630 untuk setiap artikel saat build. Judul, topik pertama, dan `coverArt` membentuk gambar untuk Open Graph, kartu X, dan data terstruktur. Pilih sampul dari `assets/og/` tanpa ekstensi. Jika sampul tidak tersedia, Hugo memakai `docs`. Bila judul tidak muat, tambahkan `ogTitle` yang lebih singkat di front matter. Halaman lain tetap menggunakan gambar umum situs.

Jalankan `python tests/og.py` setelah build produksi. Pengujian ini juga berjalan di GitHub Actions. Saat memperbarui tema Blowfish, pertahankan pemanggilan partial `article-social.html` di bagian Social pada `themes/blowfish/layouts/partials/head.html`.

Aset dasar sudah disimpan di repositori. Jika font berubah, jalankan `python scripts/og-font.py` dengan fontTools untuk menyiapkan Plus Jakarta Sans 800 dan metrik huruf. Lisensi font ada di `static/fonts/OFL.txt`. Jika ilustrasi atau font berubah, jalankan `node scripts/og-art.cjs` dengan Chrome dan playwright-core seperti pada bagian pengujian di bawah. Periksa hasilnya di `assets/og/` sebelum commit.

## Standar ilustrasi edukatif

Setiap artikel Edu memuat setidaknya satu ilustrasi yang membantu menjawab pertanyaan pembaca. Tinjau setiap bab. Jika penyebab, arah aliran, atau kondisi berubah, tambahkan ilustrasi lain di dekat penjelasannya. Judul dan keterangan harus tetap menyampaikan inti pelajaran saat JavaScript mati.

- Gunakan diagram statis untuk struktur, animasi otomatis untuk urutan proses, dan kontrol interaktif saat perubahan masukan menghasilkan keluaran yang berbeda. Tunjukkan hasil beserta alasannya.
- Jika ukuran menentukan hasil, gunakan skala yang sama untuk objek dan batasnya. Nyatakan satuan dan arti dimensinya. Misalnya, tinggi paket dan gerbang MTU sama-sama mewakili byte per paket, sedangkan analogi pipa bandwidth memakai laju transfer per detik.
- Animasikan perjalanan, titik gagal, dan percobaan ulang. Objek yang dibuang harus hilang di lokasi kegagalan. Tampilkan penghalang beserta namanya dan tunjukkan siapa yang mengubah atau membagi data. Saat membagi paket, bedakan data dan header serta periksa total datanya. Uji skenario berhasil dan gagal, termasuk hasil tiap langkah ketika animasi dimatikan.
- Pertahankan warna, satuan, ukuran, arah panah, dan skala yang konsisten antarcontoh. Nyatakan bila waktu dipercepat atau angka disederhanakan. Beri label teks agar makna tetap terbaca tanpa membedakan warna. Pisahkan unggah dan unduh jika lokasi antrean berbeda.
- Saat ada beberapa aliran data, beri setiap aliran warna, bentuk, dan label yang berbeda. Pertahankan identitasnya saat melewati perantara, berubah alamat atau port, dan saat balasan kembali. Cocokkan dengan diagram lain di artikel yang sama. Misalnya, pada NAT gunakan lingkaran hijau untuk HP dan kotak biru untuk laptop.
- Sediakan legenda yang tetap terlihat. Pisahkan lintasan paket yang berpapasan agar keduanya tetap terbaca. Bedakan status seperti hilang atau mengantre dengan teks atau pola tambahan. Uji tiap langkah, termasuk saat urutan balasan berbeda, dalam mode terang dan gelap serta tanpa mengandalkan warna.
- Gunakan SVG, CSS, dan JavaScript ringan. Animasi proses harus bisa dijeda, dilanjutkan, dan diulang. Hormati `prefers-reduced-motion` dan sediakan langkah manual. Hindari perubahan posisi kontrol selama animasi.
- Untuk simulasi, sisipkan `{{< simulasi "subnet" "Coba ubah batas jaringan" "Geser prefiks untuk melihat pembagian jaringan." >}}`. Ganti ID, judul, dan keterangan sesuai materi. Gunakan ID unik per halaman dan pertahankan tautan `#ilustrasi-<id>`.
- Daftarkan alur pesan baru di `lessons` atau fungsi khusus di `interactive` dalam `assets/js/simulasi.js`. Fungsi `draw` menghasilkan visual dan penjelasan per langkah. Gunakan `textContent` untuk masukan pembaca. Skrip hanya dimuat di halaman yang memakai shortcode simulasi.
- Uji tampilan terang dan gelap pada ponsel dan desktop, navigasi keyboard, perubahan parameter, urutan langkah, mode minim gerak, dan tombol jeda serta ulangi. Cocokkan hasil simulasi dengan angka dalam artikel.

Setelah build produksi, jalankan uji peramban lokal berikut dengan Node.js dan Chrome. Skrip membaca hasil build di `public/` tanpa server. Dependensi pengujian disimpan di direktori sementara.

```powershell
$qa = Join-Path $env:TEMP 'amatiran-qa'
npm install --prefix $qa playwright-core --ignore-scripts --no-audit --no-fund
$env:NODE_PATH = Join-Path $qa 'node_modules'
node tests/simulasi.cjs
```

## GitHub Pages

Workflow [pages.yml](.github/workflows/pages.yml) menjalankan Hugo 0.172.0 dalam mode produksi dan mengunggah isi `public/`. Tema sudah tersedia di repositori. Hugo membaca URL situs dari GitHub Pages agar tautan, indeks pencarian, dan aset dapat digunakan di alamat proyek `https://<akun>.github.io/<repo>/` maupun domain sendiri.

1. Di repositori [amatiran/amatiran.github.io](https://github.com/amatiran/amatiran.github.io), pilih **GitHub Actions** di **Settings → Pages → Build and deployment → Source**.
2. Push sumber proyek termasuk direktori `.github/workflows/` ke branch `main`. Setiap push ke `main` akan memicu penerbitan. Direktori `public/` diabaikan Git.
3. Pantau **Actions → Terbitkan Amatiran ke GitHub Pages**. Jika push pertama dilakukan sebelum Pages aktif, pilih **Run workflow** pada branch `main` setelah pengaturan selesai. Buka URL yang ditampilkan pada hasil deployment.
4. Untuk memakai domain sendiri, [verifikasi kepemilikan domain](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages) dan simpan `amatiran.net` di **Settings → Pages → Custom domain** sebelum mengarahkan DNS. Ikuti [panduan DNS GitHub Pages](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site). Aktifkan **Enforce HTTPS** setelah sertifikat tersedia. Jalankan ulang workflow agar semua URL menggunakan domain yang baru.
5. Pastikan halaman dan aset sudah dapat dibuka di domain akhir sebelum mengajukan AdSense. Berkas `ads.txt` harus dapat dibuka di akar domain tersebut.

Jika memperbarui Hugo, sesuaikan `HUGO_VERSION` dan `HUGO_SHA256` di workflow dengan versi dan checksum arsip Linux AMD64 pada [rilis Hugo](https://github.com/gohugoio/hugo/releases).

## Build produksi secara lokal

```powershell
hugo --minify --panicOnWarning --printPathWarnings
```

Gunakan direktori keluaran bersih untuk setiap rilis. Unggah hanya isi `public/` ke hosting statis dan pastikan berkas lama yang sudah dicabut tidak ikut tersaji. Hugo menghasilkan tautan produksi untuk [amatiran.net](https://amatiran.net/). Atur domain dan HTTPS di hosting, lalu gunakan `404.html` sebagai halaman galat dengan status HTTP 404.

Uji beranda, navigasi topik, artikel, pencarian, Kontak, dan Kebijakan Privasi dari ponsel. Pastikan `/robots.txt`, `/sitemap.xml`, `/peta-situs/`, dan `/index.xml` dapat dibuka tanpa login. Sitemap XML dapat dikirim melalui Google Search Console.

## Persiapan Google AdSense

Google mendukung [bahasa Indonesia](https://support.google.com/adsense/answer/9727?hl=id). Google menilai situs dan akun saat pengajuan. Persiapan teknis saja tidak menjamin persetujuan.

1. Periksa [kelayakan akun](https://support.google.com/adsense/answer/9724?hl=id), termasuk ketentuan usia 18 tahun dan akses pengelolaan situs. Tinjau [kualitas konten dan navigasi](https://support.google.com/adsense/answer/7299563?hl=id), hak penggunaan materi, serta [kebijakan penayang](https://support.google.com/publisherpolicies/answer/10437794?hl=id). Pastikan domain publik dapat diakses perayap Google tanpa tantangan keamanan atau halaman sementara.
2. Sesuaikan `content/kebijakan-privasi.md` dengan penyedia hosting, penyimpanan log, analitik, dan mitra yang benar-benar digunakan. Periksa [pengungkapan yang diwajibkan Google](https://support.google.com/adsense/answer/1348695?hl=id). Pastikan pesan Instagram dapat diterima.
3. Pengaturan AdSense ada di bagian `[advertisement]` dalam `config/_default/params.toml`. Kolom `publisher` menerima ID publik berawalan `pub-` atau `ca-pub-` diikuti 16 digit. Dengan `enabled = true`, Hugo memuat skrip satu kali di beranda, pengantar topik, dan artikel pada build produksi. Biarkan pengaturan AdSense bawaan tema kosong agar skrip tidak dimuat dua kali.
4. Buat ulang dan terbitkan situs. Periksa tag `google-adsense-account` pada sumber HTML beranda dan isi `/ads.txt` sesuai [panduan ads.txt](https://support.google.com/adsense/answer/12171612?hl=id). Konfigurasi mengasumsikan akun Google milik penerbit langsung. Jika memakai jaringan lain, sesuaikan baris penjual di `layouts/partials/extend-head-uncached.html`. Selama ID kosong, kedua penanda ini tidak dibuat.
5. Tambahkan domain di AdSense. Pilih verifikasi dengan tag meta, lalu [minta peninjauan situs](https://support.google.com/adsense/answer/7584263?hl=id). Lengkapi permintaan data akun dan pembayaran di dasbor.
6. Sebelum mengaktifkan iklan, atur mekanisme persetujuan sesuai wilayah pengunjung dan uji pilihan pengguna. Untuk iklan yang dipersonalisasi di Wilayah Ekonomi Eropa, Inggris Raya, dan Swiss, Google mewajibkan [platform pengelolaan izin bersertifikasi Google yang terintegrasi dengan TCF IAB](https://support.google.com/adsense/answer/13554116?hl=id). Konfigurasikan pesan dan daftar mitra di AdSense atau melalui penyedia yang memenuhi syarat. Proyek ini belum memasang platform tersebut.
7. Kelola [Iklan Otomatis](https://support.google.com/adsense/answer/9274019?hl=id) di dasbor AdSense. Biarkan `articleSlot = ""` jika tidak memakai unit manual. Untuk menambahkan unit manual setelah disetujui, buat unit display responsif, isi `articleSlot` dengan nomor unit di dalam tanda kutip, lalu terbitkan ulang. Unit akan muncul setelah daftar isi artikel. Periksa jaraknya dari tautan dan tombol tanpa mengeklik iklan sendiri.

Untuk menghentikan penayangan sambil mempertahankan verifikasi, kembalikan `enabled` ke `false`, buat ulang situs, lalu terbitkan hasilnya.
