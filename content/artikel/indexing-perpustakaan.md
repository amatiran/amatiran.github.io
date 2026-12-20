---
title: "Bagaimana mesin pencari menemukan halaman dalam sekejap?"
description: "Sebuah indeks kecil berisi tiga tulisan memperlihatkan cara mesin pencari mempersempit pilihan sebelum mengurutkan hasil."
summary: "Sebuah indeks kecil berisi tiga tulisan memperlihatkan cara mesin pencari mempersempit pilihan sebelum mengurutkan hasil."
weight: 3
categories: ["Edu"]
tags: ["Indeks pencarian","Canonical"]
date: 2026-12-04
publishDate: 2026-12-19
seri: search-engine
topics: ["search-engine"]
aliases: ["/artikel/cara-kerja-search-engine/indexing-perpustakaan/"]
draft: false
coverArt: docs
---

Di bagian belakang buku masak, entri “kopi” mungkin diikuti nomor halaman 12, 48, dan 93. Kamu bisa langsung membuka ketiganya tanpa memeriksa resep lain satu per satu. Pekerjaan paling lama sudah dilakukan oleh orang yang menyusun indeks buku itu.

Mesin pencari memakai gagasan serupa. Setelah mengambil halaman, mesin pencari mengolah isinya agar nanti mudah ditelusuri. Salah satu cara menata informasi ini disebut *inverted index* atau indeks terbalik.

## Menyusun indeks dari tiga judul

Anggap saja koleksi kita hanya berisi tiga tulisan berikut. Untuk menyederhanakan contoh, kita cukup mencatat kata yang ada di judulnya.

- **A**. Menyeduh kopi dengan sendok tanpa timbangan
- **B**. Memilih timbangan kopi
- **C**. Membersihkan sendok kopi

Sekarang balik cara membacanya. Mulailah dari satu kata, lalu catat di judul mana saja kata itu muncul.

| Kata | Tulisan |
| --- | --- |
| kopi | A, B, C |
| sendok | A, C |
| timbangan | A, B |

Untuk pencarian “kopi sendok timbangan”, hanya A yang muncul di ketiga baris. Kita bisa mempersempit pilihan cukup dengan membaca tiga daftar pendek.

Mesin pencari sungguhan juga menilai makna dan konteks. Kalau seseorang ingin membeli timbangan untuk menakar kopi sesendok demi sesendok, tulisan B mungkin lebih membantu meskipun kata “sendok” tidak muncul di judulnya.

{{< ilustrasi "indexing-perpustakaan" "Judul mana yang memuat ketiga kata?" "Hanya judul A yang memuat kopi, sendok, dan timbangan sekaligus." >}}

{{< simulasi "indeks" "Cari kata di tiga judul" "Ketik satu atau beberapa kata dari judul. Simulasi ini mengambil irisan daftar judul yang memuat setiap kata persis, tanpa memberi peringkat." >}}

## Satu tulisan bisa punya dua alamat

Misalnya resep A tersedia di `/kopi` dan `/kopi?cetak=1`. Isinya sama, hanya tata letaknya yang berbeda. Google bisa mengelompokkan keduanya dan memilih satu alamat utama yang disebut *canonical*.

Pengelola situs dapat [menyarankan alamat utama melalui rel="canonical"](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls). Kalau versi cetak tidak muncul sebagai hasil tersendiri, periksa alamat yang dipilih Google. Resepnya mungkin sudah masuk indeks dengan alamat yang lebih pendek.

## Bagaimana dengan halaman kedua resep?

Bayangkan halaman pertama berisi daftar bahan dan halaman kedua berisi langkah menyeduh. Kalau keduanya punya isi berbeda, pembaca yang mencari “berapa lama kopi diseduh” justru membutuhkan halaman kedua. Menandai halaman pertama sebagai alamat utama bagi keduanya memberi petunjuk yang keliru.

Bandingkan dengan versi cetak tadi. Pengunjung yang membuka halaman biasa tetap memperoleh seluruh resep yang ada di versi cetak. Pertanyaan yang bisa kamu pakai saat memeriksa dua alamat adalah “Kalau pembaca dialihkan ke salah satunya, informasi apa yang hilang?”

[Ikuti proses penyusunan indeks dalam video Amatiran tentang Google Search](https://www.youtube.com/watch?v=_mtQwuAoH2Y).
