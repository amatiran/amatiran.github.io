---
title: "Kenapa tombol sudah terlihat tetapi belum bisa dipakai?"
description: "HTML, CSS, dan JavaScript punya peran berbeda saat halaman dimuat. Waktu eksekusi satu skrip bisa menentukan kapan tombol mulai berfungsi."
summary: "HTML, CSS, dan JavaScript punya peran berbeda saat halaman dimuat. Waktu eksekusi satu skrip bisa menentukan kapan tombol mulai berfungsi."
weight: 4
categories: ["Edu"]
tags: ["DOM","CSS","JavaScript"]
date: 2026-12-15
publishDate: 2026-12-19
seri: url-browser
topics: ["url-browser"]
aliases: ["/artikel/cara-kerja-url-browser/dom-cssom-js/"]
draft: false
coverArt: webpic
---

Kamu mengetuk tombol **Tambah** di halaman belanja. Angka di keranjang tetap nol. Beberapa detik kemudian, tombol yang sama baru berfungsi.

Salah satu kemungkinan penyebabnya bisa dilihat dari sebaris HTML.

```html
<button id="tambah" type="button">Tambah</button>
```

Browser sudah punya cukup informasi untuk menggambar tombol dengan tulisan “Tambah”. Namun, di baris itu belum ada keterangan tentang barang apa yang perlu dimasukkan ke keranjang ketika tombol ditekan.

## Kapan tombol mulai merespons?

Saat membaca HTML, browser membangun struktur halaman yang disebut DOM. Setiap elemen, termasuk tombol tadi, bisa ditemukan dan diubah melalui struktur ini. Browser juga membaca aturan CSS yang menentukan warna, ukuran, dan letak tombol.

Pada contoh ini, kode JavaScript bertugas mencari tombol di DOM dan memasang fungsi yang dijalankan saat tombol diklik. Selama kode itu belum berjalan, tombol bisa terlihat lengkap dengan warna dan bayangannya tanpa bisa menambah pesanan.

{{< ilustrasi "dom-cssom-js" "Tombol sama, hasil klik berbeda" "Sebelum fungsi klik terpasang, menekan Tambah belum mengubah keranjang. Sesudahnya, satu barang masuk." >}}

Ada juga kemungkinan sebaliknya. Kode sudah berjalan, tetapi saat itu browser belum selesai membaca baris HTML yang memuat tombol. Ketika kode mencarinya, hasilnya kosong.

## Apa pengaruh async dan defer?

Untuk skrip JavaScript klasik yang dimuat dari berkas terpisah, letak dan cara pemuatannya berpengaruh.

- Tanpa atribut khusus, browser bisa berhenti membaca HTML untuk mengunduh dan menjalankan skrip.
- Dengan `async`, skrip diunduh sambil HTML dibaca, lalu dijalankan begitu siap. Elemen di bawahnya mungkin belum tersedia.
- Dengan `defer`, skrip juga diunduh sambil HTML dibaca. Eksekusinya menunggu dokumen selesai diurai dan mengikuti urutan skrip `defer` di halaman.

{{< simulasi "skrip" "Kapan browser berhenti membaca HTML?" "Setiap baris memuat satu skrip klasik eksternal yang sama. Geser waktu unduh untuk melihat kapan eksekusi skrip memotong pekerjaan browser. Satuan waktu hanya untuk perbandingan." >}}

[Contoh pemuatan skrip di MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script#async_and_defer) memperlihatkan perbedaan waktunya.

Kalau keranjang masih perlu mengambil data stok dari server, pembuat situs bisa menonaktifkan tombol sementara dan memberi keterangan “Memeriksa stok”. Pengunjung pun tahu kapan perlu menunggu dan kapan pesanannya sudah bisa masuk.

Untuk melihat bagaimana browser menyusun halaman dari HTML, CSS, dan JavaScript, kunjungi [kanal video Amatiran](https://www.youtube.com/@amatiran_net/videos).
