---
title: "Kenapa tombol bergeser saat hendak ditekan?"
description: "Foto yang terlambat dimuat bisa mengubah letak tombol. Dua angka pada elemen gambar membantu browser menyediakan ruang sejak awal."
summary: "Foto yang terlambat dimuat bisa mengubah letak tombol. Dua angka pada elemen gambar membantu browser menyediakan ruang sejak awal."
weight: 5
categories: ["Edu"]
tags: ["Rendering","Layout"]
date: 2026-12-16
publishDate: 2026-12-19
seri: url-browser
topics: ["url-browser"]
aliases: ["/artikel/cara-kerja-url-browser/rendering-path/"]
draft: false
coverArt: webpic
---

Jari sudah mengarah ke tombol “Pilih kursi”. Tepat sebelum menyentuh layar, poster film muncul di atas jadwal. Seluruh daftar bergeser ke bawah. Yang terpilih malah jam tayang lain.

Pergeseran semacam ini disebut *layout shift*. Salah satu penyebabnya adalah gambar yang ukurannya baru diketahui setelah browser telanjur menata halaman.

## Apa yang dihitung browser?

Saat menyusun halaman, browser perlu menentukan lebar dan tinggi setiap kotak serta letaknya di layar. Proses ini disebut *layout*. Sebuah judul film yang muat dalam satu baris di laptop mungkin membutuhkan tiga baris di ponsel. Posisi jadwal di bawah judul ikut menyesuaikan.

Setelah posisi dihitung, browser menyiapkan gambar teks, latar, dan elemen lain dalam tahap *paint*. Lapisan yang terpisah kemudian digabungkan agar tampil di layar.

Kalau belum ada ruang untuk poster, jadwal bisa menempati tempat yang seharusnya diisi gambar. Saat poster selesai dimuat, browser menghitung ulang posisi elemen di bawahnya. Di situlah jadwal bergeser.

{{< ilustrasi "rendering-path" "Saat poster tiba, tombol ikut turun" "Tanpa ruang yang disiapkan untuk poster, tombol Pilih kursi berpindah dari posisi semula ke bawah gambar." >}}

## Menyediakan tempat untuk poster

Misalnya poster asli berukuran 800 × 1.200 piksel. Pembuat halaman bisa mencantumkan ukurannya langsung di HTML.

```html
<img src="/poster.jpg" alt="Poster film"
     width="800" height="1200" style="max-width:100%;height:auto">
```

Dari dua angka itu browser mengetahui perbandingan lebar dan tinggi poster, yaitu 2 banding 3. Kalau kolom yang tersedia hanya selebar 320 piksel, tinggi yang perlu disediakan sudah bisa dihitung, yaitu 480 piksel.

Unduhan gambar mungkin tetap lambat. Namun, sejak awal jadwal sudah diletakkan di bawah ruang setinggi 480 piksel tadi. Begitu gambar tiba, browser tinggal mengisi tempat yang sudah tersedia.

{{< simulasi "poster" "Ke mana tombol Pilih kursi bergeser?" "Bandingkan posisi tombol saat poster tiba. Menyediakan ruang dengan rasio yang tepat menjaga tombol tetap di tempatnya." >}}

Prinsip yang sama berlaku untuk ruang iklan dan konten sematan. [Panduan web.dev tentang pergeseran tata letak](https://web.dev/articles/optimize-cls) memuat contoh cara menyediakan ruang untuk beberapa jenis konten tersebut.

Untuk mengikuti proses browser menggambar halaman, cari pembahasan cara kerja browser di [daftar video Amatiran](https://www.youtube.com/@amatiran_net/videos).
