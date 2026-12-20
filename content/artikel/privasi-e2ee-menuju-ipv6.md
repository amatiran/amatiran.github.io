---
title: "Rekaman CCTV sudah terenkripsi. Siapa yang masih bisa melihatnya?"
description: "Perlindungan tayangan langsung, rekaman tersimpan, dan cuplikan notifikasi bisa berbeda. Keterangan tentang pemegang kunci membantu menjelaskan batasnya."
summary: "Perlindungan tayangan langsung, rekaman tersimpan, dan cuplikan notifikasi bisa berbeda. Keterangan tentang pemegang kunci membantu menjelaskan batasnya."
weight: 5
categories: ["Edu"]
tags: ["CCTV","Privasi","Enkripsi"]
date: 2026-11-22
publishDate: 2026-12-19
seri: cctv-iot-cgnat
topics: ["cctv-iot-cgnat"]
aliases: ["/artikel/cara-kerja-cctv-iot-cgnat/privasi-e2ee-menuju-ipv6/"]
draft: false
coverArt: keypic
---

Setiap ada gerakan di depan pagar, ponsel menampilkan cuplikan kecil dari kamera. Setelah kamu mengaktifkan enkripsi ujung ke ujung, cuplikan itu mungkin tidak tersedia lagi.

Contohnya ada pada kamera Ring. Menurut [keterangan Ring tentang pratinjau notifikasi](https://ring.com/support/articles/ko6mf/Understanding-Rich-Notifications), fitur *Video Preview Alerts* tidak bisa digunakan bersamaan dengan enkripsi ujung ke ujung. Merek lain bisa punya rancangan berbeda. Contoh ini menunjukkan mengapa kita perlu membaca keterangan perlindungan untuk tiap fitur.

## Di mana enkripsi berakhir?

Bayangkan kamera mengirim rekaman melalui sambungan TLS ke server. Server membuka data untuk memprosesnya, lalu mengirim gambar ke ponsel melalui sambungan TLS lain. [TLS melindungi data selama pengiriman](https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Transport_Layer_Security), tetapi dalam rancangan ini server bisa membaca gambar di antara kedua sambungan.

Pada sistem dengan [enkripsi ujung ke ujung](https://ring.com/support/articles/myr75/using-video-end-to-end-encryption), kamera mengenkripsi gambar untuk perangkat penerima yang berwenang. Server masih bisa meneruskan atau menyimpan data terenkripsi tanpa memiliki kunci untuk membuka gambarnya.

Jadi, mengetahui bahwa rekaman melewati server saja belum menjawab siapa yang bisa melihat isi rekaman.

{{< ilustrasi "privasi-e2ee-menuju-ipv6" "Apa yang bisa dilihat server perantara?" "Pada contoh pertama server membuka gambar sebelum mengirimnya lagi. Pada contoh kedua, gambar tetap terkunci di server." >}}

## Tiga hal yang perlu dicari di dokumentasi kamera

**Cakupan perlindungan.** Periksa penjelasan untuk tayangan langsung, rekaman yang disimpan di server, suara, dan gambar kecil di notifikasi. Keterangan tentang salah satunya belum tentu berlaku untuk yang lain.

**Perangkat yang mendapat akses.** Cari tahu cara menambahkan ponsel baru, berbagi akses dengan anggota keluarga, dan mencabut akses dari ponsel lama.

**Pemulihan kunci.** Periksa apa yang terjadi kalau ponsel hilang atau kunci pemulihan tidak tersedia. Apakah rekaman lama masih bisa dibuka setelah akun dipulihkan?

Pertanyaan terakhir sebaiknya dijawab saat ponsel lama masih ada di tangan. Dengan begitu, kamu punya kesempatan untuk menyiapkan pemulihan sebelum mengganti perangkat.

Untuk melihat bagaimana rekaman sampai ke ponsel, cari pembahasan privasi CCTV di [kanal video Amatiran](https://www.youtube.com/@amatiran_net/videos).
