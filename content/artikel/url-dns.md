---
title: "Bagian mana dari alamat web yang dicari lewat DNS?"
description: "Dua halaman bisa punya alamat berbeda dan memakai jawaban DNS yang sama. Letak garis miring pertama setelah nama situs memberi petunjuknya."
summary: "Dua halaman bisa punya alamat berbeda dan memakai jawaban DNS yang sama. Letak garis miring pertama setelah nama situs memberi petunjuknya."
weight: 1
categories: ["Edu"]
tags: ["URL","DNS"]
date: 2026-12-10
publishDate: 2026-12-19
seri: url-browser
topics: ["url-browser"]
aliases: ["/artikel/cara-kerja-url-browser/url-dns/"]
draft: false
coverArt: dns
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

{{< simulasi "dns" "Siapa yang tahu alamat example.net?" "Saat cache kosong, resolver mengikuti rujukan dari server akar ke .net, lalu meminta alamat ke server DNS yang berwenang. Nama dan IP hanya contoh." >}}

## Mengapa temanmu sudah melihat situs baru?

Misalnya kedai memindahkan situs ke server lain pukul 10.00. Lima menit sebelumnya, resolver yang kamu pakai mendapat alamat server lama dengan masa berlaku (*TTL*) 900 detik. Lima belas menit itu dihitung sejak resolver menerima jawaban pukul 09.55. Jadi, sampai pukul 10.10 resolver tersebut masih bisa memberikan alamat lama.

Temanmu memakai resolver lain yang baru pertama kali menanyakan alamat kedai pukul 10.02. Kalau server DNS yang berwenang sudah memberikan alamat baru, kalian bisa melihat dua versi situs meski mengetik nama yang sama.

Kalau ternyata alamat server yang dituju sama dan hanya satu foto yang tertinggal, periksa juga [salinan foto di cache HTTP browser]({{< relref "/artikel/cache-browser.md" >}}). DNS menyimpan jawaban tentang nama host, sedangkan cache HTTP bisa menyimpan isi foto.

Untuk mengikuti perjalanan sebuah URL sampai halaman tampil, buka [daftar video Amatiran tentang cara kerja internet](https://www.youtube.com/@amatiran_net/videos).
