---
title: "Kenapa alamat IP ponsel saya sama dengan milik tetangga?"
description: "Alamat privat bisa dipakai berulang kali di jaringan terpisah. Kenali tiga rentangnya dan cara DHCP membagikan alamat ketika ponsel tersambung ke Wi-Fi."
summary: "Alamat privat bisa dipakai berulang kali di jaringan terpisah. Kenali tiga rentangnya dan cara DHCP membagikan alamat ketika ponsel tersambung ke Wi-Fi."
weight: 2
categories: ["Edu"]
tags: ["DHCP","IP privat"]
date: 2026-11-25
publishDate: 2026-12-19
seri: ipv4
topics: ["ipv4"]
aliases: ["/artikel/cara-kerja-ipv4/publik-privat-dhcp/"]
draft: false
coverArt: serverpic
---

Di rumahmu, ponsel mendapat alamat `192.168.1.20`. Di rumah sebelah, ponsel temanmu juga mendapat `192.168.1.20`. Selama dua jaringan itu terpisah, tidak ada yang perlu berebut alamat.

Bayangkan kamar nomor 20 di dua apartemen. Resepsionis di gedung pertama tahu persis kamar mana yang dimaksud ketika penghuni menelepon. Kurir dari luar perlu tahu alamat gedungnya juga.

{{< ilustrasi "publik-privat-dhcp" "Alamat sama di dua rumah" "Kedua ponsel memakai 192.168.1.20. Masing-masing terhubung ke router di rumahnya sendiri." >}}

## Kenali tiga kelompok alamat privat

[RFC 1918](https://www.rfc-editor.org/rfc/rfc1918.html#section-3) mencadangkan tiga rentang alamat IPv4 untuk jaringan privat.

| Mulai | Sampai |
| --- | --- |
| `10.0.0.0` | `10.255.255.255` |
| `172.16.0.0` | `172.31.255.255` |
| `192.168.0.0` | `192.168.255.255` |

Rentang kedua sering membingungkan. Alamat `172.31.1.10` termasuk privat, sedangkan `172.32.1.10` sudah berada di luar ketiga rentang tadi. Melihat angka 172 di depan saja belum cukup.

## Siapa yang membagikan alamat di jaringan?

Ketika ponsel tersambung ke Wi-Fi, biasanya ada layanan bernama DHCP di router yang menawarkan alamat yang tersedia. Ponsel juga bisa mendapat informasi tentang batas jaringan, alamat router yang dipakai untuk menuju jaringan lain, dan server DNS.

Dalam [pembagian alamat secara dinamis lewat DHCP](https://www.rfc-editor.org/rfc/rfc2131.html#section-3.1), alamat dipinjamkan untuk jangka waktu tertentu. Ponsel bisa memperpanjang masa pinjam. Karena itu, mematikan lalu menyalakan Wi-Fi belum tentu membuat angkanya berubah.

Kalau ingin melihat perbedaannya, buka detail Wi-Fi di dua perangkat yang tersambung ke jaringan rumah yang sama. Bandingkan kolom **alamat IP** dan **router** atau **gateway**. Alamat perangkat biasanya berbeda. Alamat router sering kali sama karena keduanya memakai jalur keluar yang sama.

{{< simulasi "dhcp" "Bagaimana HP mendapat alamat pertama?" "Pada jaringan rumah ini, router menjalankan layanan DHCP. HP mencari layanan, menerima tawaran, meminta alamat, lalu mendapat konfirmasi." >}}

## Bagaimana kalau dua perangkat meminta alamat yang sama?

Misalnya ponsel meninggalkan rumah sampai masa pinjam `192.168.1.20` habis. Selama ponsel pergi, server DHCP meminjamkan alamat itu ke TV. Saat pulang, ponsel bisa meminta alamat lamanya lagi. Server yang tahu alamat itu sudah dipakai TV bisa menolak permintaan tersebut. Ponsel kemudian memulai lagi proses pencarian alamat.

Kalau aplikasi di laptop menyimpan alamat lama ponsel, sekarang laptop bisa salah menghubungi TV. Itu juga alasan untuk [memeriksa alamat yang aktif setelah pindah jaringan]({{< relref "/artikel/ip-ponsel-pindah-jaringan.md" >}}).

Untuk perangkat yang sering dituju, misalnya printer, sejumlah router menyediakan reservasi DHCP. Kamu memilih perangkat di router dan menentukan alamat yang perlu ditawarkan kepadanya. Dengan begitu, laptop tidak perlu mencari alamat printer yang baru setelah masa pinjam berakhir.

Untuk melihat bagaimana router membagikan alamat ke perangkat di rumah, cari pembahasan IPv4 di [kanal Amatiran](https://www.youtube.com/@amatiran_net/videos).
