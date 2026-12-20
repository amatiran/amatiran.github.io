---
title: "Mengapa angka dalam alamat IPv4 hanya sampai 255?"
description: "Satu kelompok angka pada alamat IPv4 menempati delapan bit. Dari sini kita bisa menghitung batas nilainya dan jumlah seluruh kombinasi IPv4."
summary: "Satu kelompok angka pada alamat IPv4 menempati delapan bit. Dari sini kita bisa menghitung batas nilainya dan jumlah seluruh kombinasi IPv4."
weight: 1
categories: ["Edu"]
tags: ["IPv4","Biner"]
date: 2026-11-23
publishDate: 2026-12-19
seri: ipv4
topics: ["ipv4"]
aliases: ["/artikel/cara-kerja-ipv4/ipv4-32bit/"]
draft: false
coverArt: routerpic
---

Mana yang bisa jadi alamat IPv4, `192.168.1.255` atau `192.168.1.256`?

Selisihnya cuma satu. Tapi untuk menulis angka 256 dalam bentuk biner, komputer perlu satu tempat tambahan yang tidak tersedia.

## Coba dengan tiga sakelar dulu

Masing-masing sakelar punya dua posisi, mati atau nyala. Kita tulis sebagai `0` dan `1`. Dengan tiga sakelar kamu bisa menyusun delapan pola.

```text
000  001  010  011  100  101  110  111
```

Kalau dihitung dari nol, pola terakhir bernilai tujuh. Tambahkan satu sakelar dan jumlah polanya berlipat dua.

Di alamat IPv4, setiap kelompok angka di antara titik mewakili **delapan bit**. Delapan sakelar memberi 256 pola. Karena kita mulai dari nol, angka terakhirnya 255. Jadi alamat pertama tadi sesuai format IPv4, meski dalam jaringan tertentu alamat itu punya fungsi khusus.

{{< ilustrasi "ipv4-32bit" "Berapa nilai delapan bit ini?" "Setiap bit yang menyala menambahkan angka di bawahnya. Jika semuanya menyala, jumlahnya 255." >}}

| Desimal | Biner |
| --- | --- |
| 0 | `00000000` |
| 1 | `00000001` |
| 255 | `11111111` |
| 256 | `100000000` |

Angka 256 membutuhkan tempat kesembilan. Itulah sebabnya `192.168.1.256` tidak valid sebagai alamat IPv4.

## Berapa banyak alamat yang tersedia?

[Spesifikasi IPv4](https://www.rfc-editor.org/rfc/rfc791.html#section-2.3) menetapkan panjang alamat sebesar 32 bit, dibagi menjadi empat kelompok berisi delapan bit. Masing-masing kelompok punya 256 kemungkinan. Hasil perkaliannya adalah **4.294.967.296 kombinasi**.

Jumlah alamat yang bisa dibagikan untuk penggunaan publik lebih kecil karena ada rentang yang disisihkan untuk fungsi tertentu.

Bahkan alamat yang penulisannya benar belum tentu bisa dipakai oleh satu perangkat. Dalam jaringan `192.168.1.0/24`, misalnya, `192.168.1.255` digunakan untuk mengirim ke seluruh perangkat di jaringan tersebut. Fungsi khusus itu bergantung pada batas jaringan yang dipakai.

Untuk melihat cara membaca alamat IPv4 dalam bentuk biner, buka [daftar video edukasi Amatiran](https://www.youtube.com/@amatiran_net/videos).
