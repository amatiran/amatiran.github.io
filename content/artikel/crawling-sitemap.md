---
title: "Dari mana Google tahu ada artikel baru?"
description: "Tautan internal dan sitemap sama-sama membantu Google menemukan halaman. Keduanya punya kegunaan yang berbeda bagi pengelola situs."
summary: "Tautan internal dan sitemap sama-sama membantu Google menemukan halaman. Keduanya punya kegunaan yang berbeda bagi pengelola situs."
weight: 1
categories: ["Edu"]
tags: ["Googlebot","Sitemap"]
date: 2026-12-01
publishDate: 2026-12-19
seri: search-engine
topics: ["search-engine"]
aliases: ["/artikel/cara-kerja-search-engine/crawling-sitemap/"]
draft: false
coverArt: searchpic
---

Coba buka beranda blogmu dan cari tulisan terakhir yang kamu terbitkan. Kali ini, ikuti tautan yang ada di halaman. Kalau tulisan itu hanya bisa ditemukan dengan mengetik judulnya di kotak pencarian, ada satu jalur yang mungkin terlewat saat menata situs.

Googlebot bisa menemukan alamat baru ketika membaca halaman yang sudah dikenalnya. Misalnya, di beranda ada tautan ke kumpulan resep. Di halaman kumpulan itu ada tautan ke resep kopi tubruk. Ketika Googlebot mengunjungi kumpulan resep, alamat tulisan baru tadi bisa masuk daftar halaman yang akan dikunjungi.

## Ketika artikel hanya beredar di grup percakapan

Siapa pun yang menerima tautannya bisa membuka resep. Namun, pembaca yang datang lewat beranda belum tentu punya jalan ke sana. Halaman yang tidak mendapat tautan dari halaman lain di situs yang sama sering disebut *orphan page*.

Salah satu cara mengenalkan alamatnya ke mesin pencari adalah mencantumkannya dalam *sitemap*. Berkas ini biasanya berisi daftar URL yang dianggap penting oleh pengelola situs. Menurut [panduan Google tentang sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview), pencantuman URL membantu proses penemuan, tetapi Google belum tentu mengunjungi atau mengindeks semua halaman yang terdaftar.

Kebalikannya juga berlaku. Menghapus satu alamat dari sitemap tidak membuatnya hilang dari hasil pencarian kalau Google masih bisa menemukannya lewat tautan lain.

{{< ilustrasi "crawling-sitemap" "Dua jalan untuk menemukan resep" "Mesin pencari bisa menemukan alamat resep dari tautan di ulasan atau dari daftar URL di sitemap." >}}

## Tempat yang pas untuk menyisipkan tautan

Misalnya kamu sudah punya ulasan alat seduh. Di paragraf tentang harga timbangan, pembaca mungkin mulai bertanya apakah alat itu wajib dibeli. Di situlah kamu bisa menyisipkan kalimat sederhana.

> Kalau belum punya timbangan, kamu bisa mencoba resep kopi dengan takaran sendok makan.

Jadikan “resep kopi dengan takaran sendok makan” sebagai tautan. Pembaca tahu apa yang akan mereka temukan sebelum mengekliknya. Googlebot pun punya jalan menuju resep dari halaman yang sudah dikenal.

[Lihat bagaimana Googlebot mengikuti tautan dalam video Amatiran tentang mesin pencari](https://www.youtube.com/watch?v=_mtQwuAoH2Y).
