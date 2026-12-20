---
title: "Halaman terbuka, tetapi fotonya hilang. Apa arti kode 404 di browser?"
description: "Satu halaman bisa memicu banyak permintaan HTTP. Tab Network membantu menemukan berkas mana yang gagal dimuat dan respons yang diberikan server."
summary: "Satu halaman bisa memicu banyak permintaan HTTP. Tab Network membantu menemukan berkas mana yang gagal dimuat dan respons yang diberikan server."
weight: 3
categories: ["Edu"]
tags: ["HTTP","QUIC"]
date: 2026-12-13
publishDate: 2026-12-19
seri: url-browser
topics: ["url-browser"]
aliases: ["/artikel/cara-kerja-url-browser/http3-quic/"]
draft: false
coverArt: webpic
---

Nama barang, harga, dan ulasannya sudah muncul. Di tempat foto produk, yang terlihat hanya teks “Tas kanvas warna hijau”. Ketika kamu membuka tab **Network** di alat pengembang browser, ada satu baris merah dengan kode `404`.

Bagaimana halaman yang jelas-jelas bisa dibuka mendapat respons “tidak ditemukan”?

## Periksa alamat di baris yang merah

Buka tab **Network** sebelum memuat ulang halaman. Cari permintaan bertipe dokumen, lalu lihat alamat dan statusnya. Misalnya, permintaan `GET /tas-kanvas` berhasil dengan status `200 OK`. Di tengah dokumen HTML yang dikirim server ada baris ini.

```html
<img src="/foto/tas-hijau.jpg" alt="Tas kanvas warna hijau">
```

Yang tercantum di situ adalah lokasi foto. Kalau belum punya salinannya, browser perlu meminta `/foto/tas-hijau.jpg` secara terpisah. Permintaan itulah yang mendapat `404` kalau foto sudah dipindah dan alamat lama tidak lagi dilayani.

| Kode | Arti respons untuk alamat yang diminta |
| --- | --- |
| `200` | Permintaan berhasil. |
| `301` | Berkas atau halaman sudah pindah permanen. |
| `404` | Server tidak menemukan sumber yang diminta. |
| `500` | Server mengalami kesalahan saat memproses permintaan. |

MDN menyediakan [daftar kode status HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status) untuk memeriksa respons lain.

{{< ilustrasi "http3-quic" "Dua permintaan pada satu halaman" "Server menemukan halaman tas, tetapi tidak menemukan berkas fotonya. Tiap permintaan punya kode respons sendiri." >}}

## Apakah semua foto harus mengantre?

HTTP/2 bisa mengirim beberapa respons melalui satu koneksi TCP. Kalau sebagian data TCP hilang, data yang datang setelahnya bisa ikut menunggu sampai urutannya lengkap, termasuk data untuk foto lain.

[HTTP/3 memakai aliran QUIC yang terpisah](https://www.rfc-editor.org/rfc/rfc9114.html#section-2). Ketika data yang hilang hanya dibutuhkan satu aliran, aliran lain masih bisa melanjutkan pengiriman. Semuanya tetap berbagi kapasitas jaringan.

{{< simulasi "http" "Saat sebagian data foto A hilang" "Kedua foto tersedia di server. Pada HTTP/2, celah di aliran TCP bisa menahan data foto B. Pada HTTP/3, aliran B bisa selesai lebih dulu jika seluruh datanya sudah tiba." >}}

Untuk foto tas tadi, petunjuk terpenting tetap alamat di baris merah. Server sudah menjawab permintaan tersebut. Cukup periksa apakah nama dan lokasi berkas di HTML cocok dengan tempat foto disimpan.

Untuk melihat bagaimana browser meminta setiap berkas, buka [daftar video edukasi Amatiran](https://www.youtube.com/@amatiran_net/videos).
