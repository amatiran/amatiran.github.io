---
title: "IPv6 laptop sudah berganti, kok alamat lama masih ada?"
ogTitle: "Kenapa IPv6 lama masih ada?"
description: "Di satu Wi-Fi, laptop bisa punya dua alamat IPv6 sementara sekaligus. Ikuti nasib unduhan yang masih berjalan saat alamat lama berstatus deprecated."
summary: "Satu alamat masih dipakai mengunduh berkas, satu lagi siap dipakai untuk koneksi baru. Kapan alamat lama benar-benar kedaluwarsa?"
categories: ["Edu"]
tags: ["IPv6", "SLAAC", "Privasi"]
date: 2026-12-24
topics: ["jaringan"]
draft: false
coverArt: routerpic
---

Kamu sedang mengunduh berkas besar di laptop. Iseng mengecek detail Wi-Fi, kamu menemukan dua baris alamat IPv6 bertanda *temporary*. Salah satunya malah punya label tambahan, *deprecated*. Kok alamat yang sudah diganti masih dipajang?

**Alamat lama masih bisa dipakai oleh koneksi yang telanjur berjalan.** Laptop sudah punya alamat pengganti untuk koneksi baru. Kalau alamat lama langsung dibuang, unduhanmu bisa ikut terputus.

## Apa yang berganti kalau Wi-Fi tetap sama?

Di jaringan yang memakai *Stateless Address Autoconfiguration* (SLAAC), router bisa mengumumkan prefiks yang boleh dipakai perangkat untuk membentuk alamatnya sendiri. Misalnya, Wi-Fi keluarga mendapat [satu jaringan /64]({{< relref "/artikel/blok-ipv6-isp.md" >}}).

Kalau fitur alamat sementara aktif, laptop bisa membuat bagian belakang alamat secara acak dan menggantinya secara berkala. Coba bandingkan dua alamat contoh ini dari kiri ke kanan.

{{< ilustrasi "pasangan-ipv6" "Satu Wi-Fi, dua alamat sementara" "Empat kelompok pertama sama. Untuk membedakan keduanya, kita sebut alamat yang berakhir 7a10 sebagai A dan yang berakhir 92bc sebagai B." >}}

Kenapa repot mengganti alamat? Kalau laptop terus memakai satu alamat lengkap, pengelola situs bisa lebih mudah mengaitkan kunjunganmu dari waktu ke waktu. Pergantian ini mengurangi satu petunjuk. Situs masih bisa mengenalimu lewat akun yang kamu pakai untuk masuk, dan prefiks jaringanmu pun bisa tetap sama.

## Ada dua hitung mundur

Bayangkan pukul 09.50 kamu mulai mengunduh berkas lewat satu koneksi TCP dengan alamat A. Di laptop, sisa *preferred lifetime* A tinggal 10 menit, sedangkan *valid lifetime* masih 70 menit. Kedua hitungan itu berjalan **bersamaan**.

- Pukul **10.00**, hitungan pertama habis. A berstatus *deprecated*. Laptop mengutamakan alamat lain yang masih berstatus *preferred* untuk koneksi baru yang sesuai.
- Pukul **11.00**, hitungan kedua habis. A sudah tidak sah dipakai, meski unduhannya belum selesai.

{{< simulasi "umuripv6" "Kapan laptop beralih dari A ke B?" "Pada 10.00, unduhan lama bisa terus memakai A sementara koneksi baru memakai B. Pada 11.00, A tidak bisa dipakai lagi. Waktu dipercepat dan jam dipilih sebagai contoh." >}}

Laptop biasanya menyiapkan B sesaat sebelum masa *preferred* A habis. Jadi, kalau kamu sempat melihat keduanya sekaligus, kamu mungkin sedang melihat proses pergantian yang normal.

## Kalau unduhannya baru selesai pukul 11.05?

Misalkan pukul 10.55 unduhan sudah mencapai 98%. Lima menit kemudian A kedaluwarsa. Berapa pun bagian yang tersisa, koneksi TCP tadi tidak bisa begitu saja mengganti alamat sumbernya menjadi B. Alamat IP di kedua ujung ikut menentukan [identitas koneksi TCP]({{< relref "/artikel/tcp-tls-handshake.md" >}}).

Aplikasi bisa membuka koneksi baru memakai B. Kalau aplikasi dan server mendukung melanjutkan unduhan, aplikasi bisa meminta bagian berkas yang belum diterima. Kalau tidak, kamu mungkin harus mengunduhnya dari awal.

Jadi, saat melihat dua baris *temporary*, coba perhatikan sisa waktunya. Kalau *preferred* sudah nol tetapi *valid* masih tersisa, sekarang kamu tahu kenapa baris itu masih ada.

Cara perangkat menyiapkan alamat pengganti dijelaskan di [RFC 8981 bagian 3.5](https://www.rfc-editor.org/rfc/rfc8981.html#section-3.5). Untuk melihat apa yang terjadi ketika masa berlaku habis, baca [RFC 4862 bagian 5.5.4](https://www.rfc-editor.org/rfc/rfc4862.html#section-5.5.4).

Mau lanjut belajar jaringan lewat animasi? Jelajahi [daftar video Amatiran](https://www.youtube.com/@amatiran_net/videos).
