---
title: "Dapat IPv6 /56, kok Wi-Fi di rumah pakai /64?"
description: "Router menerima /56 dari ISP, tetapi HP menampilkan /64. Coba hitung berapa jaringan IPv6 yang bisa kamu pisahkan untuk keluarga, tamu, dan kamera."
summary: "Ke mana perginya delapan bit di antara /56 dan /64? Coba bagi satu blok IPv6 untuk tiga jaringan di rumah."
categories: ["Edu"]
tags: ["IPv6", "Subnet", "DHCPv6-PD"]
date: 2026-12-23
topics: ["jaringan"]
draft: false
coverArt: routerpic
---

Di halaman status router, kolom *Delegated Prefix* menampilkan `2001:db8:1234:ab00::/56`. Begitu kamu buka pengaturan Wi-Fi di HP, panjang prefiksnya malah `/64`. Padahal HP tersambung ke router itu juga. Mana yang benar?

**Keduanya bisa benar.** Angka `/56` menunjukkan ukuran seluruh blok yang dipercayakan penyedia internet (ISP) ke router kamu. Wi-Fi keluarga memakai satu bagian dari blok itu, yaitu satu jaringan `/64`.

## Bagian mana yang bisa diubah router?

Bayangkan kamu mau memisahkan Wi-Fi keluarga, Wi-Fi tamu, dan jaringan kamera. Router mendukung tiga jaringan lokal terpisah. Lewat mekanisme yang disebut *DHCPv6 Prefix Delegation* (DHCPv6-PD), router mendapat satu blok untuk dibagi di rumah.

Mari kita perbesar bagian `ab00`. Kalau kamu sudah tahu [cara membaca alamat IPv6]({{< relref "/artikel/cara-membaca-ipv6.md" >}}), satu digit heksadesimal mewakili empat bit. Tiga kelompok pertama, `2001:db8:1234`, mengisi 48 bit. Tambahkan `ab` dan kita sampai di bit ke-56.

Jadi, untuk mencapai 64 bit, masih ada tempat untuk **dua digit**. Router bisa mengisi keduanya seperti ini.

| Jaringan | 56 bit dari ISP | 8 bit pilihan router | Prefiks jaringan |
| --- | --- | --- | --- |
| Keluarga | `2001:db8:1234:ab` | `00` | `2001:db8:1234:ab00::/64` |
| Tamu | `2001:db8:1234:ab` | `01` | `2001:db8:1234:ab01::/64` |
| Kamera | `2001:db8:1234:ab` | `02` | `2001:db8:1234:ab02::/64` |

Perhatikan baris pertama. Tulisan sebelum garis miring sama persis dengan yang ada di halaman status router. Bedanya, pada `/56` dua nol terakhir masih bisa diganti saat memilih jaringan. Pada `/64` keluarga, kedua nol itu sudah menjadi bagian tetap dari prefiks.

## Berarti cuma bisa pasang 256 perangkat?

Setiap digit punya 16 kemungkinan, dari `0` sampai `f`. Dua digit memberi kita 16 × 16 = 256 pilihan, dari `00` sampai `ff`. Yang kita hitung tadi adalah **jumlah jaringan /64**. Setelah tiga jaringan dipakai, masih ada 253 lagi.

Di dalam tiap jaringan, masih tersisa 64 bit dari total 128 bit alamat IPv6. Misalnya, HP dengan alamat `2001:db8:1234:ab00::25` dan laptop dengan alamat `2001:db8:1234:ab00::83` bisa sama-sama memakai Wi-Fi keluarga. Keduanya hanya menghabiskan satu baris di tabel tadi.

## Kalau ISP memberi /60, masih cukup?

Coba ganti ukuran blok di bawah. Perhatikan berapa digit di kelompok keempat yang masih bisa kamu pilih.

{{< simulasi "delegasi" "Berapa jaringan /64 yang muat?" "Dari /56 tersedia dua digit untuk memilih 256 jaringan /64. Dari /60 tinggal satu digit untuk 16 jaringan. Satu /64 hanya cukup untuk satu jaringan /64." >}}

Dengan `/60`, jaringan terakhir kita berakhir di `ab0f`. Kalau kamu lanjut ke `ab10`, digit ketiganya sudah berubah. Kamu keluar dari blok yang diberikan ISP.

Kalau yang didelegasikan hanya `/64`, cek lagi kebutuhanmu. Menambah satu pemancar Wi-Fi di lantai atas untuk memperluas jaringan keluarga yang sama tetap bisa memakai prefiks yang sama. Membuat jaringan tamu terpisah dengan `/64` sendiri membutuhkan satu lagi. Ingat juga untuk mengatur firewall agar tamu tidak bisa mengakses kamera.

Saat mengecek router, cari kolom *Delegated Prefix* atau *DHCPv6-PD*. Panjang prefiks pada alamat WAN router saja belum memberi tahu berapa banyak jaringan yang bisa kamu buat di rumah.

Untuk mendalami cara router menerima dan membagi blok, lihat [contoh delegasi di RFC 9915](https://www.rfc-editor.org/rfc/rfc9915.html) dan [panduan ukuran blok pelanggan di RFC 6177](https://www.rfc-editor.org/rfc/rfc6177.html). Kamu juga bisa membandingkannya dengan [pembagian subnet IPv4]({{< relref "/artikel/subnet-24-25.md" >}}).

Lebih suka belajar lewat animasi? Pilih topik berikutnya di [daftar video Amatiran](https://www.youtube.com/@amatiran_net/videos).
