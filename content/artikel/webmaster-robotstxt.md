---
title: "Apa yang terjadi kalau robots.txt mengembalikan 404?"
description: "Kode 404 pada robots.txt dan pada halaman artikel punya dampak berbeda. Begini cara membaca keduanya saat memeriksa situs di Search Console."
summary: "Kode 404 pada robots.txt dan pada halaman artikel punya dampak berbeda. Begini cara membaca keduanya saat memeriksa situs di Search Console."
weight: 2
categories: ["Edu"]
tags: ["robots.txt","Search Console"]
date: 2026-12-02
publishDate: 2026-12-19
seri: search-engine
topics: ["search-engine"]
aliases: ["/artikel/cara-kerja-search-engine/webmaster-robotstxt/"]
draft: false
coverArt: searchpic
---

Dua permintaan di catatan server sama-sama berakhir dengan kode `404`. Yang pertama meminta `/robots.txt`. Yang kedua meminta `/resep/kopi`.

Kalau resep kopi yang kamu harapkan muncul di Google, mulai dari baris kedua. Pada alamat itu, Googlebot meminta isi resep dan server menjawab bahwa halamannya tidak ditemukan. Mungkin alamatnya sudah berubah menjadi `/resep/kopi-tubruk` sementara tautan lama masih terpasang di beranda.

## Kalau yang hilang justru daftar aturan

Berkas `robots.txt` berisi petunjuk tentang bagian situs yang boleh dirayapi. Ketika Google mendapat `404` untuk berkas ini, Google menganggap tidak ada pembatasan perayapan dari `robots.txt`. Halaman resep tetap bisa diminta.

{{< ilustrasi "webmaster-robotstxt" "Dua alamat, dua arti 404" "Jika robots.txt tidak ditemukan, Google masih bisa meminta resep. Jika halaman resep memberi 404, isinya tidak tersedia di alamat itu." >}}

Respons `503` punya arti lain. Server sedang tidak bisa melayani permintaan, padahal mungkin saja ada aturan yang seharusnya dibaca. Dalam [dokumentasi penanganan robots.txt](https://developers.google.com/crawling/docs/robots-txt/robots-txt-spec), Google menjelaskan bahwa selama 12 jam pertama setelah kegagalan seperti ini, perayapan situs dihentikan sementara dan pengambilan berkas terus dicoba. Jika masalah berlanjut, salinan terakhir yang berhasil diambil bisa digunakan.

## Mengapa alamat yang diblokir masih bisa muncul?

Google bisa mengetahui alamat halaman dari tautan di situs lain. Meski isi halaman tidak boleh diambil, alamat itu sendiri masih mungkin muncul di hasil pencarian.

Kalau tujuannya mengeluarkan halaman publik dari indeks, Google perlu bisa membaca arahan `noindex` di halaman atau respons HTTP. Memblokir kunjungan lewat `robots.txt` justru bisa menghalangi Google membaca arahan tersebut. Untuk dokumen pribadi, batasi akses dengan autentikasi.

Setelah memperbaiki alamat resep tadi, buka [Inspeksi URL](https://support.google.com/webmasters/answer/9012289). Bandingkan hasil kunjungan terakhir Google dengan pengujian URL aktif. Hasil yang berbeda bisa berarti perbaikannya sudah tayang, tetapi Google belum berkunjung kembali.

[Tonton pembahasan Googlebot dan robots.txt di Amatiran](https://www.youtube.com/watch?v=_mtQwuAoH2Y).
