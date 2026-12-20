---
title: "Bagaimana router membedakan balasan untuk ponsel dan laptop?"
description: "Dua perangkat bisa membuka situs yang sama dari satu alamat IPv4 publik. Nomor port dan catatan koneksi membantu router mengirim balasan ke perangkat yang tepat."
summary: "Dua perangkat bisa membuka situs yang sama dari satu alamat IPv4 publik. Nomor port dan catatan koneksi membantu router mengirim balasan ke perangkat yang tepat."
weight: 3
categories: ["Edu"]
tags: ["NAT","CGNAT"]
date: 2026-11-26
publishDate: 2026-12-19
seri: ipv4
topics: ["ipv4"]
aliases: ["/artikel/cara-kerja-ipv4/router-nat-cgnat/"]
draft: false
coverArt: routerpic
---

Ponselmu meminta foto es kopi. Di saat yang sama, laptop temanmu meminta daftar harga dari situs kedai yang sama. Kedua perangkat memakai Wi-Fi rumah, dan server kedai melihat satu alamat IPv4 publik untuk keduanya.

Saat foto dan daftar harga dikirim kembali, bagaimana router tahu ke mana masing-masing harus diteruskan?

## Perhatikan angka setelah tanda titik dua

Kita pakai alamat publik contoh `203.0.113.8`. Angka ini berasal dari [rentang khusus untuk dokumentasi](https://www.rfc-editor.org/rfc/rfc5737.html). Ponsel dan laptop masing-masing membuka koneksi TCP ke server kedai pada port `443`.

Kebetulan keduanya memilih port asal `51000`. Di jaringan rumah, router masih bisa membedakannya dari alamat IP masing-masing. Setelah keduanya memakai alamat keluar yang sama, router perlu mempertahankan pembeda itu.

| Perangkat | Alamat dan port di rumah | Alamat dan port yang dilihat server |
| --- | --- | --- |
| Ponsel | `192.168.1.20:51000` | `203.0.113.8:40001` |
| Laptop | `192.168.1.21:51000` | `203.0.113.8:40002` |

Dalam contoh ini, router menerjemahkan alamat sekaligus nomor port. Mekanisme tersebut sering disebut NAT. Istilah yang lebih spesifik dalam [RFC 3022](https://www.rfc-editor.org/rfc/rfc3022.html#section-2.2) adalah *Network Address Port Translation* atau NAPT.

{{< ilustrasi "router-nat-cgnat" "Ke mana balasan dari kedai dikirim?" "Port tujuan 40001 mengarah ke ponsel. Port 40002 mengarah ke laptop, meski keduanya memakai port lokal 51000." >}}

## Saat balasan tiba

Misalnya server kedai mengirim balasan ke `203.0.113.8:40002`. Cocokkan angka itu dengan kolom kanan. Di baris yang sama, ada `192.168.1.21:51000`. Router menerjemahkan kembali alamat dan port tujuan, lalu meneruskan paket ke laptop.

Untuk mengirim foto ke ponsel, server membalas melalui koneksi yang memakai port `40001`. Router bisa membedakan keduanya meski isi percakapan dengan kedai terenkripsi.

Nomor port tadi berlaku untuk contoh koneksi yang sedang aktif. Kalau besok kamu membuka situs itu lagi, router bisa memilih nomor lain. Angka `40001` tidak melekat selamanya pada ponselmu.

{{< simulasi "nat" "Dua pesanan, satu alamat publik" "Lingkaran hijau mengikuti koneksi HP lewat port publik 40001. Kotak biru mengikuti koneksi laptop lewat port 40002. Saat balasan kembali, keduanya menuju port lokal 51000 di perangkat masing-masing." >}}

## Bagaimana kalau kamu membuka dua tab di laptop?

Dua tab yang menampilkan menu dan halaman pembayaran bisa berbagi satu koneksi HTTP/2 ke server yang sama. Dalam kasus itu, router cukup memakai satu entri untuk koneksi tersebut. Browser membedakan respons kedua halaman lewat nomor aliran data di dalam koneksi.

Kalau browser justru membuka koneksi TCP kedua ke alamat dan port server yang sama dari IP lokal yang sama, ia perlu memakai port asal lain, misalnya `51001`. Router sekarang punya dua koneksi laptop yang perlu dicatat. Jadi, menghitung baris di tabel NAT tidak langsung memberi tahu berapa tab yang sedang dibuka.

Untuk melihat tabel NAT berubah saat paket datang dan pergi, cari pembahasan IPv4 di [daftar video Amatiran](https://www.youtube.com/@amatiran_net/videos).
