---
title: "Alamat IP di router berbeda dari hasil cek IP. Apakah ini CGNAT?"
description: "Bandingkan alamat ponsel, sisi WAN router, dan alamat yang dilihat situs untuk memahami di mana operator bisa menerjemahkan IPv4 sekali lagi."
summary: "Bandingkan alamat ponsel, sisi WAN router, dan alamat yang dilihat situs untuk memahami di mana operator bisa menerjemahkan IPv4 sekali lagi."
weight: 5
categories: ["Edu"]
tags: ["IPv4","CGNAT"]
date: 2026-11-30
publishDate: 2026-12-19
seri: ipv4
topics: ["ipv4", "cctv-iot-cgnat"]
aliases: ["/artikel/cara-kerja-ipv4/rangkuman-ipv6/"]
draft: false
coverArt: serverpic
---

Di halaman pengaturan router, alamat IPv4 pada kolom **WAN** dimulai dengan `100.64`. Sementara itu, situs pengecek IP menampilkan angka yang sama sekali berbeda. Kamu sudah memastikan ponsel terhubung ke Wi-Fi rumah dan VPN sedang mati.

Salah satu penjelasannya adalah *Carrier-Grade NAT* atau CGNAT. Operator memakai mekanisme ini agar beberapa pelanggan bisa berbagi satu alamat IPv4 publik.

## Empat alamat dalam satu perjalanan

Anggap ponsel sedang membuka situs kedai kopi. Berikut contoh alamat yang ditemui sepanjang jalan.

| Letak | Alamat IPv4 |
| --- | --- |
| Ponsel di jaringan rumah | `192.168.1.20` |
| Router yang dituju ponsel untuk keluar dari rumah | `192.168.1.1` |
| Sisi WAN router yang terhubung ke operator | `100.64.8.12` |
| Alamat asal yang dilihat server kedai | `203.0.113.8` |

Ada empat alamat, tetapi alamat asal paket dalam contoh ini hanya berubah dua kali.

Perubahan pertama terjadi di router rumah. Alamat asal `192.168.1.20` diterjemahkan menjadi `100.64.8.12`. Perubahan kedua terjadi di perangkat operator, dari `100.64.8.12` menjadi `203.0.113.8`.

Lalu ke mana `192.168.1.1`? Itu alamat router yang dipakai ponsel sebagai tujuan perantara di jaringan lokal. Ponsel menyerahkan paket kepadanya untuk diteruskan ke luar.

{{< ilustrasi "rangkuman-ipv6" "Alamat asal yang terlihat di tiap tahap" "Paket dari ponsel berganti alamat asal di router rumah, lalu di jaringan operator. Server kedai melihat alamat terakhir." >}}

{{< simulasi "cgnat" "Dua rumah memakai satu IP publik" "Lingkaran hijau menandai koneksi rumah A dan kotak biru menandai koneksi rumah B. Perangkat CGNAT operator memakai port yang berbeda untuk meneruskan balasan ke rumah yang tepat." >}}

## Seberapa kuat petunjuknya?

[RFC 6598](https://www.rfc-editor.org/rfc/rfc6598.html#section-7) mencadangkan rentang `100.64.0.0` sampai `100.127.255.255` untuk ruang alamat bersama. Mendapat alamat WAN di rentang itu merupakan petunjuk kuat adanya penerjemahan alamat di jaringan operator.

Perbedaan dua alamat saja belum cukup untuk memastikan CGNAT. Kalau router tambahan di rumah tersambung ke modem yang juga berfungsi sebagai router, penerjemahan kedua bisa terjadi di rumah sendiri. Periksa perangkat mana yang langsung terhubung ke operator sebelum menanyakan jenis sambungan kepada penyedia internet.

Untuk melihat jalur paket melewati router rumah dan operator, cari pembahasan NAT dan CGNAT di [kanal Amatiran](https://www.youtube.com/@amatiran_net/videos).
