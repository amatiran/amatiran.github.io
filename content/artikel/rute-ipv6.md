---
title: "Tiga rute IPv6 cocok sekaligus, router pilih yang mana?"
description: "Coba ganti alamat tujuan dan lihat kapan router memilih rute /64, /48, atau ::/0. Kenali cara kerja longest prefix match lewat contoh jaringan kampus."
summary: "Ubah satu angka di alamat printer, dan paket bisa keluar lewat kabel yang berbeda."
categories: ["Edu"]
tags: ["IPv6", "Routing", "Router"]
date: 2026-12-28
topics: ["jaringan"]
draft: false
coverArt: routerpic
---

Kamu mau mencetak laporan di lab kampus. Printer lab sedang dipakai, jadi kamu memilih printer perpustakaan. Di layar laptop, alamat kedua printer itu nyaris kembar.

- Lab memakai `2001:db8:42:7::25`.
- Perpustakaan memakai `2001:db8:42:8::25`.

Bedanya cuma angka `7` dan `8`. Tapi di ruang jaringan, paket untuk printer lab keluar lewat kabel khusus menuju lab. Paket untuk printer perpustakaan keluar lewat kabel ke router pusat kampus.

Kok router tahu harus pilih kabel yang mana?

## Satu alamat masuk ke tiga baris

Bayangkan kamu bisa mengintip tabel penerusan di router gedung kuliah. Ada tiga baris yang menarik perhatianmu.

| Tujuan | Teruskan ke |
| --- | --- |
| `::/0` | Router ISP |
| `2001:db8:42::/48` | Router pusat kampus |
| `2001:db8:42:7::/64` | Router lab |

Coba baca dari atas. Baris pertama cocok dengan semua alamat IPv6. Baris kedua mencakup seluruh blok kampus, termasuk lab. Baris terakhir khusus untuk jaringan lab. Jadi, **alamat printer lab cocok dengan ketiganya**.

Kuncinya ada di angka setelah garis miring. Angka itu menyatakan [berapa bit awal alamat yang harus sama](https://www.rfc-editor.org/rfc/rfc4291.html#section-2.3). Satu kelompok angka heksadesimal pada [alamat IPv6]({{< relref "/artikel/cara-membaca-ipv6.md" >}}) mewakili 16 bit. Di contoh ini kita bisa menghitungnya per kelompok.

{{< ilustrasi "prefiks-rute" "Bagian mana yang diperiksa router?" "Empat kelompok pertama alamat printer lab ditulis lengkap. Rute /48 mensyaratkan tiga kelompok pertama sama. Rute /64 juga mensyaratkan kelompok keempat bernilai 0007." >}}

Perhatikan dua titik berurutan di `2001:db8:42::/48`. Kalau ditulis lengkap, kelompok keempat di alamat jaringan itu berisi nol. Apakah printer harus punya angka nol di posisi itu juga? Batas 48 bit sudah tercapai tepat setelah `0042`. Jadi angka `0007` maupun `0008` sama-sama lolos.

## Kenapa rute lab menang?

Di antara rute yang cocok, router memilih **prefiks terpanjang**. Istilahnya [*longest prefix match*](https://www.rfc-editor.org/rfc/rfc7608.html#section-2). Kita anggap semua rute di tabel aktif dan tak ada kebijakan khusus yang mengubah pilihan router.

Untuk printer lab, ada rute yang cocok sampai 64 bit. Itu sebabnya paket diteruskan ke router lab meski barisnya kita tulis paling bawah. Panjang di sini dihitung dalam bit. Router tak perlu mengukur panjang kabel atau mencoba ketiga jalur untuk mencari yang paling cepat.

{{< simulasi "rute" "Ganti tujuan paket di router gedung" "Printer lab cocok dengan ketiga rute dan memakai /64. Printer perpustakaan cocok dengan dua rute dan memakai /48. Untuk server di luar blok kampus, hanya rute bawaan ::/0 yang cocok." >}}

Sekarang pilih printer perpustakaan. Angka `0008` membuat rute lab gugur. Rute `/48` masih cocok, jadi router gedung menyerahkan paket ke router pusat kampus. Router pusat kemudian menentukan sendiri ke mana paket itu diteruskan.

## Kenapa ada rute yang cocok dengan semuanya?

Coba pilih server luar kampus di simulasi. Kelompok ketiganya sudah berbeda, yaitu `0043`. Kedua rute kampus gugur. Tinggal `::/0`, atau *default route*. Syaratnya nol bit awal harus sama, sehingga alamat apa pun bisa cocok.

Dengan satu baris itu, router gedung bisa menyerahkan tujuan yang tak punya rute lebih spesifik ke ISP. Semua alamat di contoh ini memakai [blok khusus dokumentasi](https://www.rfc-editor.org/rfc/rfc3849.html), jadi kamu bisa membacanya sebagai contoh di atas kertas.

Lalu, apa yang terjadi kalau rute khusus lab dinonaktifkan? Pilih lagi printer lab dan hilangkan centang **Rute lab aktif**. Alamat printer lab masih cocok dengan `/48`. Paket akan keluar ke pusat kampus, sama seperti paket untuk printer perpustakaan. Sampai atau tidaknya ke lab kini bergantung pada rute yang tersedia di sana.

Kalau penasaran bagaimana satu blok besar bisa memuat banyak jaringan seperti lab dan perpustakaan, lanjut baca [cara router membagi blok IPv6 dari ISP]({{< relref "/artikel/blok-ipv6-isp.md" >}}). Untuk penjelasan jaringan lewat animasi, mampir ke [daftar video Amatiran](https://www.youtube.com/@amatiran_net/videos).
