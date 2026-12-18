---
title: "Apa yang terjadi setelah kita menekan Enter di browser?"
description: "Satu halaman web bisa muncul sedikit demi sedikit. Setiap bagian yang terlihat memberi petunjuk tentang pekerjaan yang sedang dilakukan browser."
summary: "Satu halaman web bisa muncul sedikit demi sedikit. Setiap bagian yang terlihat memberi petunjuk tentang pekerjaan yang sedang dilakukan browser."
weight: 20
draft: false
linkTitle: "Browser"
topic: url-browser
featuredSummary: 'Dari pencarian alamat IP hingga halaman tampil di layar, ikuti perjalanan satu permintaan web.'
---

Kamu membuka halaman menu sebuah kedai. Nama minuman dan harganya sudah terbaca. Foto es kopi masih kosong, sedangkan tombol untuk memesan baru merespons beberapa detik kemudian.

Dari sisi pengunjung, rasanya seperti menunggu satu halaman selesai dimuat. Di sisi browser, ada beberapa pekerjaan yang bisa berlangsung bersamaan.

## Mencari alamat dan membuka sambungan

Dari URL seperti `https://kedai.example/menu`, browser mengambil nama `kedai.example`. Jika alamat IP untuk nama itu belum tersedia, browser memerlukan bantuan [DNS untuk mencari alamat server]({{< relref "/artikel/cara-kerja-url-browser/url-dns.md" >}}). Bagian `/menu` baru digunakan saat meminta halaman.

Kalau perlu membuka sambungan HTTPS baru, browser juga memeriksa identitas server dan menyiapkan enkripsi. Pada HTTP/2, kita bisa melihat [perbedaan tugas TCP dan TLS]({{< relref "/artikel/cara-kerja-url-browser/tcp-tls-handshake.md" >}}) dengan cukup jelas.

## Satu permintaan bisa memicu puluhan permintaan lain

Server mengirim dokumen HTML berisi daftar minuman. Di dalamnya ada rujukan ke foto, lembar gaya, jenis huruf, dan kode untuk keranjang belanja. Browser bisa mulai mengambil berkas itu sambil terus membaca dokumen.

Setiap permintaan punya hasil sendiri. Itu sebabnya [halaman menu bisa terbuka meski fotonya gagal dimuat]({{< relref "/artikel/cara-kerja-url-browser/http3-quic.md" >}}).

Browser juga sudah bisa menggambar tombol sebelum kode yang menangani pesanan selesai dijalankan. Kalau kamu pernah menekan tombol yang tampak siap tetapi belum bereaksi, salah satu penjelasannya ada pada [waktu eksekusi JavaScript]({{< relref "/artikel/cara-kerja-url-browser/dom-cssom-js.md" >}}).

## Kapan halaman terasa siap?

Bagi orang yang hanya ingin membandingkan harga, halaman tadi sudah berguna sejak daftar minuman muncul. Bagi orang yang ingin memesan, halaman baru terasa siap ketika tombolnya berfungsi dan [letaknya tidak bergeser saat foto muncul]({{< relref "/artikel/cara-kerja-url-browser/rendering-path.md" >}}).

Coba buka tab **Network** di alat pengembang browser, lalu muat ulang sebuah halaman. Perhatikan berkas mana yang masih diunduh ketika kamu sudah bisa membaca paragraf pertama.

Untuk melihat urutannya dalam animasi, cari pembahasan cara kerja browser di [daftar video Amatiran](https://www.youtube.com/@amatiran_net/videos).
