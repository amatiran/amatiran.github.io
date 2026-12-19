---
title: "Bagian mana dari alamat web yang dicari lewat DNS?"
description: "Dua halaman bisa punya alamat berbeda dan memakai jawaban DNS yang sama. Letak garis miring pertama setelah nama situs memberi petunjuknya."
summary: "Dua halaman bisa punya alamat berbeda dan memakai jawaban DNS yang sama. Letak garis miring pertama setelah nama situs memberi petunjuknya."
weight: 1
categories: ["Edu"]
tags: ["URL","DNS"]
draft: false
coverArt: dns
homeOrder: 7
---

Bandingkan dua alamat ini.

- `https://kedai.example/menu`
- `https://kedai.example/kontak`

Yang satu menampilkan harga minuman, yang lain berisi nomor telepon. Saat mencari alamat IP lewat DNS, browser cukup memakai nama yang sama untuk keduanya, yaitu `kedai.example`.

Nama di atas memakai akhiran `.example` khusus untuk ilustrasi. Kamu bisa mencoba perbandingan serupa dengan membuka dua tulisan di situs yang sama.

{{< ilustrasi "url-dns" "Bagian mana yang dicari lewat DNS?" "Kedua URL memakai nama host kedai.example. Bagian setelahnya menentukan halaman yang diminta ke server." >}}

## Nama server dan halaman yang diminta

Dalam URL pertama, `https` menunjukkan cara browser berkomunikasi dengan server. Nama `kedai.example` disebut *hostname*. Bagian `/menu` disebut *path* dan memberi tahu server halaman mana yang diminta melalui HTTP.

Sekarang perhatikan `https://pesan.kedai.example/menu`. Sekilas mirip dengan alamat awal. Bedanya, kata `pesan` muncul sebelum nama kedai dan dipisahkan oleh titik. Itu menghasilkan nama host lain. Browser perlu mengetahui alamat untuk nama tersebut meskipun pada akhirnya kedua nama bisa mengarah ke alamat IP yang sama.

## Siapa yang mencari jawabannya?

Perangkat biasanya meminta bantuan layanan yang disebut *resolver*. Kalau masih menyimpan jawaban yang berlaku, resolver bisa langsung mengembalikannya.

Kalau harus mencari dari awal, misalnya untuk nama berakhiran `.net`, resolver bisa meminta petunjuk ke server akar. Dari sana ia memperoleh rujukan ke server pengelola `.net`, lalu ke server yang berwenang menjawab untuk domain yang dicari. [Standar dasar DNS](https://www.rfc-editor.org/rfc/rfc1034.html#section-5) menjelaskan cara resolver menelusuri rujukan ini.

Jawaban bisa disimpan sementara sesuai masa berlakunya. Inilah salah satu alasan membuka halaman kontak setelah halaman menu tidak selalu memerlukan pencarian DNS baru.

Kalau beranda bisa terbuka tetapi halaman pemesanan gagal, periksa nama di bilah alamat. Perubahan dari `/menu` ke `/pesan` dan perubahan dari `kedai.example` ke `pesan.kedai.example` memberi titik awal pemeriksaan yang berbeda.

Untuk mengikuti perjalanan sebuah URL sampai halaman tampil, buka [daftar video Amatiran tentang cara kerja internet](https://www.youtube.com/@amatiran_net/videos).
