---
title: "HP cuma punya IPv6, kok situs IPv4 masih bisa dibuka?"
description: "Ikuti cara DNS64 menyusun alamat IPv6 dari catatan A, lalu lihat NAT64 menerjemahkan paket dan mengantar balasan server IPv4 ke HP."
summary: "HP menghubungi alamat IPv6. Server menerima koneksi IPv4. Coba ikuti satu paket sampai balasannya pulang."
categories: ["Edu"]
tags: ["IPv6", "IPv4", "DNS64", "NAT64"]
date: 2026-12-29
topics: ["jaringan", "url-browser"]
draft: false
coverArt: routerpic
---

Kamu membuka jadwal keberangkatan bus di HP. Halamannya muncul. Temanmu yang mengurus situs itu malah bingung. “Lho, server kami baru punya IPv4. Katanya jaringan HP kamu cuma pakai IPv6?”

Kalian lalu mencocokkan catatan koneksi. Di HP, alamat tujuan tertulis `2001:db8:64::c000:221`. Di server, alamat yang menerima koneksi adalah `192.0.2.33`. Sekilas, tak ada satu angka pun yang bisa dijadikan pegangan.

Padahal, **seluruh alamat IPv4 server ada di ujung alamat IPv6 itu**. Coba kita bongkar dari belakang.

## Kok 33 bisa jadi 21?

Pisahkan `c000:221` menjadi empat pasang digit. Ingat, [nol di depan tiap kelompok IPv6 boleh dihilangkan]({{< relref "/artikel/cara-membaca-ipv6.md" >}}). Jadi `221` kita tulis lengkap dulu menjadi `0221`.

| Potongan | Pertama | Kedua | Ketiga | Keempat |
| --- | --- | --- | --- | --- |
| Heksadesimal | `c0` | `00` | `02` | `21` |
| Desimal | 192 | 0 | 2 | 33 |

Di heksadesimal, satu langkah ke kiri nilainya naik 16 kali lipat. Jadi `21` berarti 2 × 16 + 1, pas 33. Baca baris terbawah dari kiri ke kanan dan tambahkan titik. Ketemu deh, `192.0.2.33`.

Dalam contoh ini operator menyisihkan prefiks `2001:db8:64::/96` untuk penerjemahan. Dari 128 bit alamat IPv6, 96 bit awal sudah ditentukan. Sisa 32 bit di belakang pas untuk satu alamat IPv4. [RFC 6052](https://www.rfc-editor.org/rfc/rfc6052.html#section-2.2) juga mengatur panjang prefiks lain, jadi trik membaca empat pasang digit terakhir ini khusus untuk susunan /96. Semua alamat di sini contoh dokumentasi.

## Siapa yang menyusun alamat tadi?

Saat kamu mengetik `jadwal.example`, HP meminta catatan **AAAA** lewat [DNS]({{< relref "/artikel/url-dns.md" >}}). Itu catatan untuk alamat IPv6. Nama situsnya ada, tapi pengelolanya baru memasang catatan **A**, yaitu alamat IPv4.

Di jaringan kita, penjawab DNS milik operator punya fitur **DNS64**. Setelah mendapat jawaban bahwa AAAA kosong, ia mencari catatan A. Alamat dari catatan itulah yang disisipkan ke prefiks tadi. HP menerima hasilnya sebagai jawaban AAAA.

{{< simulasi "dns64" "Coba tambahkan IPv6 di sisi situs" "Jika hanya ada A, DNS64 menyusun AAAA dari prefiks operator dan IPv4 server. Jika sudah ada AAAA asli, secara bawaan DNS64 mengembalikan alamat asli itu." >}}

Coba pilih **A dan AAAA**. Sekarang HP mendapat `2001:db8:7::80`. Sesuai [aturan bawaan DNS64](https://www.rfc-editor.org/rfc/rfc6147.html#section-5.1.1), alamat asli itu dipakai apa adanya. Kalau jalur IPv6 ke server tersedia, koneksi bisa langsung lewat IPv6.

## Server melihat alamat siapa?

Kembalikan pilihan ke **Hanya A**. HP sudah punya alamat tujuan, tapi siapa yang akan menerima paket ke sana? Operator memasang [rute untuk prefiks khusus tadi]({{< relref "/artikel/rute-ipv6.md" >}}) menuju penerjemah **NAT64**. Di sinilah paket berganti dari IPv6 ke IPv4.

Misalnya browser membuka koneksi TCP dari port `51000` ke port HTTPS `443`. NAT64 mengambil IPv4 tujuan dari ujung alamat tadi. Untuk sisi pengirim, NAT64 meminjamkan alamat IPv4 miliknya, `203.0.113.9`, dengan port `40001`.

{{< simulasi "nat64" "Ikuti koneksi jadwal bus sampai balasannya pulang" "Server membalas ke 203.0.113.9 port 40001. Catatan NAT64 memasangkan alamat dan port itu dengan 2001:db8:1::5 port 51000 di HP. Port server tetap 443 di kedua sisi." >}}

Tekan **Jeda**, lalu **Lanjut** sampai langkah ketiga. Perhatikan tujuan balasan. Server cuma tahu alamat IPv4 milik NAT64. Kalau ada dua HP yang membuka jadwal yang sama lewat alamat IPv4 itu, bagaimana caranya membedakan balasan?

Untuk koneksi kedua ke server yang sama, penerjemah bisa memakai port lain, misalnya `40002`. Saat balasan TCP datang ke `40001`, [NAT64 yang menyimpan status koneksi](https://www.rfc-editor.org/rfc/rfc6146.html#section-1.2) tahu harus mengirimkannya ke HP pertama di port `51000`. Di layar HP, balasan datang dari alamat IPv6 yang dihubungi sejak awal.

Itulah sebabnya catatan di kedua ujung tadi bisa sama-sama benar. Kalau temanmu ingin tahu apakah servernya sudah melayani IPv6 secara langsung, coba cocokkan jawaban AAAA dari DNS pengelola situs dengan yang diterima HP. Pada contoh jadwal bus, hanya penjawab DNS operator yang memberikan AAAA. Servernya sendiri masih melayani IPv4.

Kalau HP punya kedua jalur sekaligus, bagaimana browser memilih yang lebih dulu tersambung? Lanjut baca [cara kerja Happy Eyeballs]({{< relref "/artikel/happy-eyeballs.md" >}}) atau mampir ke [daftar video Amatiran](https://www.youtube.com/@amatiran_net/videos).
