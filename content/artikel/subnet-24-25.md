---
title: "Apa arti /24 dan /25 di belakang alamat IP?"
description: "Perubahan satu angka pada panjang prefiks bisa mengubah cara ponsel mengirim data ke printer. Contoh ini menunjukkan letak batas kedua jaringan."
summary: "Perubahan satu angka pada panjang prefiks bisa mengubah cara ponsel mengirim data ke printer. Contoh ini menunjukkan letak batas kedua jaringan."
weight: 4
categories: ["Edu"]
tags: ["Subnet","IPv4"]
date: 2026-11-27
publishDate: 2026-12-19
seri: ipv4
topics: ["ipv4"]
aliases: ["/artikel/cara-kerja-ipv4/subnet-24-25/"]
draft: false
coverArt: routerpic
---

Ponsel kasir punya alamat `192.168.1.20`. Printer struk ada di `192.168.1.150`. Keduanya tersambung ke jaringan kedai. Apakah data struk perlu melewati router?

Ada satu informasi yang belum kita punya, yaitu panjang prefiks jaringan. Biasanya angka ini ditulis setelah garis miring, misalnya `/24`.

## Saat keduanya memakai /24

Alamat IPv4 panjangnya 32 bit. Angka `/24` berarti 24 bit pertama menunjukkan jaringan. Kalau di pengaturan Wi-Fi kamu melihat *subnet mask* `255.255.255.0`, artinya sama.

Dalam contoh ini, tiga kelompok pertama sama-sama `192.168.1`. Ponsel menganggap printer berada di jaringan lokal. Jika keduanya terhubung pada segmen yang sama dan komunikasi diizinkan, ponsel bisa mengirim langsung tanpa meminta router meneruskan paket ke jaringan lain.

## Sekarang bagi menjadi dua /25

Kita pakai satu bit tambahan untuk membedakan dua jaringan. Masing-masing punya 128 kombinasi alamat, termasuk alamat jaringan dan *broadcast*.

{{< ilustrasi "subnet-24-25" "Satu rentang, dua cara membaginya" "Ponsel .20 dan printer .150 satu jaringan pada /24. Batas baru di antara .127 dan .128 memisahkan keduanya pada /25." >}}

| Jaringan | Rentang angka terakhir | Perangkat contoh |
| --- | --- | --- |
| `192.168.1.0/25` | 0 sampai 127 | Ponsel kasir di `.20` |
| `192.168.1.128/25` | 128 sampai 255 | Printer di `.150` |

Sekarang ponsel melihat printer berada di jaringan lain. Untuk mencapainya, ponsel memerlukan rute, biasanya lewat *default gateway*. Router juga harus punya jalur dan aturan yang mengizinkan paket itu lewat.

[Standar komunikasi perangkat IPv4](https://www.rfc-editor.org/rfc/rfc1122.html#page-47) menjelaskan cara perangkat menentukan apakah tujuan berada di jaringan lokal.

Kalau printer dipindahkan ke segmen kasir dan diberi alamat `192.168.1.50/25`, kedua perangkat kembali berada di rentang pertama. Cukup lihat batas di angka 127 tadi untuk memahami alasannya.

## Kenapa printer tidak bisa memakai angka 127?

Satu blok /25 memuat 128 alamat. Di blok pertama, `.0` menandai jaringannya dan `.127` dipakai untuk mengirim ke seluruh perangkat di blok itu (*broadcast*). Di blok kedua, pasangan alamat khusus itu bergeser menjadi `.128` dan `.255`.

Jadi, pilihan alamat perangkat di blok pertama adalah `.1` sampai `.126`. Di blok kedua pilihannya `.129` sampai `.254`. Masing-masing punya 126 alamat yang bisa dipakai, termasuk alamat untuk router jika ada.

Coba bandingkan `.126` dan `.129`. Selisihnya cuma tiga, tetapi keduanya dipisahkan batas jaringan. Sebaliknya, `.1` dan `.126` masih satu jaringan meski angkanya berjauhan.

{{< simulasi "subnet" "Coba ubah batas jaringan" "Geser panjang prefiks untuk membagi 192.168.1.0/24. Perhatikan kapan ponsel .20 dan printer .150 memerlukan router untuk saling menjangkau." >}}

Untuk melihat bagaimana satu jaringan dibagi menjadi dua, cari pembahasan subnet di [daftar video Amatiran](https://www.youtube.com/@amatiran_net/videos).
