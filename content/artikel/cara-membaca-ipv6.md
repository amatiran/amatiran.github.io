---
title: "Berapa banyak angka nol di balik tanda :: pada alamat IPv6?"
ogTitle: "Cara membaca tanda :: pada alamat IPv6"
description: "Coba buka singkatan alamat IPv6 menjadi delapan blok. Cari tahu kenapa 0042 boleh ditulis 42, tapi 4200 tak boleh dipendekkan begitu saja."
summary: "Dua alamat IPv6 yang panjangnya berbeda bisa menunjuk ke alamat yang sama. Coba hitung blok yang tersembunyi di balik tanda ::."
categories: ["Edu"]
tags: ["IPv6", "Alamat IP"]
date: 2026-12-21
topics: ["jaringan"]
draft: false
coverArt: routerpic
---

Kamu menyalin alamat IPv6 dari catatan ke kolom pengaturan router. Setelah disimpan, sebagian besar angka nolnya hilang. Huruf besar pun berubah jadi huruf kecil.

- Yang kamu tempel `2001:0DB8:0000:0000:0000:0000:0000:0042`
- Yang muncul lagi `2001:db8::42`

Apakah ada bagian yang terpotong? Coba hitung bagian yang masih terlihat. Ada `2001`, `db8`, dan `42`. **Tanda `::` mengisi lima blok yang tersisa**, masing-masing bernilai nol. Kedua tulisan tadi mewakili alamat yang sama.

## Kenapa harus ada delapan blok?

Kalau [IPv4 memakai 32 bit]({{< relref "/artikel/ipv4-32bit.md" >}}), IPv6 memakai 128 bit. Supaya mudah dibaca, kita bisa membaginya menjadi delapan blok berisi 16 bit. Satu digit heksadesimal mewakili empat bit. Itu sebabnya tiap blok cukup ditulis dengan empat digit, memakai angka `0` sampai `9` dan huruf `a` sampai `f`.

Ada dua cara menghemat tempat. Di dalam satu blok, kamu boleh membuang nol di depan. Blok `0DB8` menjadi `db8`, `0042` menjadi `42`, dan `0000` cukup ditulis `0`. Sampai di sini, kedelapan blok masih kelihatan.

`2001:db8:0:0:0:0:0:42`

Sekarang ganti deretan lima blok nol di tengah dengan `::`. Hasilnya persis seperti yang ditampilkan router. Untuk membacanya dari arah sebaliknya, kurangi delapan dengan jumlah blok yang terlihat di kedua sisi `::`.

{{< simulasi "ipv6" "Buka singkatan IPv6 menjadi delapan blok" "Pada 2001:db8::42, tiga blok terlihat dan lima blok disingkat. Pada 2001:db8:7::42, angka 7 menempati satu tempat lagi sehingga hanya empat blok yang disingkat." >}}

## Kalau ada dua deretan nol, mana yang disingkat?

Misalnya, alamatmu setelah nol di depan dibuang berbentuk seperti ini.

`2001:db8:0:0:7:0:0:42`

Kalau kedua deretan ikut disingkat, hasilnya `2001:db8::7::42`. Ada empat blok kosong yang perlu dikembalikan. Berapa yang harus diletakkan sebelum `7`? Bisa satu, dua, atau tiga. Posisi `7` jadi tak pasti. Itu sebabnya [aturan penulisan IPv6](https://www.rfc-editor.org/rfc/rfc4291.html#section-2.2) hanya mengizinkan satu `::` dalam satu alamat.

[Pedoman penulisan standar](https://www.rfc-editor.org/rfc/rfc5952.html#section-4) memilih deretan nol terpanjang. Kalau panjangnya sama, pilih yang pertama. Satu blok nol yang berdiri sendiri tetap ditulis `0`. Hurufnya ditulis kecil.

| Delapan blok | Bentuk yang dianjurkan |
| --- | --- |
| `2001:db8:0:0:7:0:0:42` | `2001:db8::7:0:0:42` |
| `2001:db8:0:7:0:0:0:42` | `2001:db8:0:7::42` |

## Coba cek satu angka di ujung

Kembali ke router tadi. Bagaimana kalau yang muncul justru `2001:db8::4200`? Jumlah blok yang diwakili `::` masih lima. Bedanya baru kelihatan saat kamu melengkapi blok terakhir.

| Di layar | Setelah dilengkapi | Cocok dengan catatan? |
| --- | --- | --- |
| `42` | `0042` | Ya |
| `4200` | `4200` | Tidak |

Nol di belakang ikut menentukan nilai. Jadi kalau kamu ragu setelah menyalin alamat, buka dulu `::`, tambahkan nol **di kiri** sampai tiap blok berisi empat digit, lalu cocokkan blok demi blok.

Semua contoh di sini memakai [awalan khusus dokumentasi](https://www.rfc-editor.org/rfc/rfc3849.html). Kalau yang berubah di ponselmu memang nilai alamatnya, lanjut baca [kenapa IP ponsel bisa berubah saat pindah jaringan]({{< relref "/artikel/ip-ponsel-pindah-jaringan.md" >}}).

Suka belajar jaringan lewat animasi? [Lihat daftar video Amatiran di YouTube](https://www.youtube.com/@amatiran_net/videos).
