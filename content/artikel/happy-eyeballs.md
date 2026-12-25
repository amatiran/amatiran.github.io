---
title: "Laptop sudah punya IPv6, kok browser masih pakai IPv4?"
ogTitle: "Kenapa browser masih pakai IPv4?"
description: "Satu situs punya alamat IPv6 dan IPv4. Coba ubah waktu sambung di simulasi Happy Eyeballs dan lihat kapan browser memilih masing-masing alamat."
summary: "IPv4 cuma butuh 60 milidetik untuk tersambung. IPv6 butuh 280 milidetik. Kok IPv6 bisa menang?"
categories: ["Edu"]
tags: ["IPv6", "IPv4", "Happy Eyeballs", "DNS"]
date: 2026-12-25
topics: ["jaringan", "url-browser"]
draft: false
coverArt: webpic
---

Kamu sudah mengecek laptop dan memastikan IPv6 berfungsi. Situs yang kamu buka juga punya alamat IPv6. Tapi ketika kamu mengintip alamat server di browser, yang muncul malah empat angka yang dipisahkan titik. Kok masih pakai IPv4?

**Browser bisa mencoba alamat kedua selagi menunggu alamat pertama.** Kalau percobaan lewat IPv4 lebih dulu berhasil, browser bisa langsung memakai koneksi itu. Trik ini dikenal dengan nama *Happy Eyeballs*.

## Satu nama situs, dua pilihan alamat

Misalkan kamu membuka situs toko buku. Laptopmu bisa mengakses internet lewat IPv4 dan IPv6 sekaligus. Kondisi ini disebut *dual-stack*.

Saat [mencari alamat toko lewat DNS]({{< relref "/artikel/url-dns.md" >}}), browser bisa memperoleh dua jenis catatan. Catatan **AAAA** berisi alamat IPv6, sedangkan **A** berisi alamat IPv4. Masing-masing jenis bisa punya beberapa alamat. Kita ambil satu saja dari tiap jenis.

{{< ilustrasi "dua-alamat-toko" "Dua alamat untuk toko yang sama" "Dalam contoh ini, toko.example punya alamat IPv6 2001:db8::8 dari catatan AAAA dan IPv4 192.0.2.8 dari catatan A. Keduanya sudah tersedia sebelum browser mulai menyambung." >}}

Sekarang bayangkan jalur IPv6 ke toko itu sedang bermasalah. Kalau browser harus menunggu sampai percobaan pertama dinyatakan gagal, kamu ikut menunggu di depan layar kosong. Padahal pintu sebelah bisa saja langsung dibuka.

## Berapa lama IPv4 harus menunggu giliran?

Kita pakai contoh browser yang perlu membuat [koneksi TCP baru]({{< relref "/artikel/tcp-tls-handshake.md" >}}). IPv6 ada di urutan pertama. Kalau setelah **250 milidetik** (seperempat detik) percobaan itu masih menggantung, browser mulai mencoba IPv4. Percobaan IPv6 tetap berjalan.

Misalkan IPv4 butuh 60 milidetik sejak mulai dicoba sampai tersambung. Kapan koneksinya siap? Hitung dari saat browser pertama kali mencoba IPv6.

**250 ms menunggu giliran + 60 ms menyambung = 310 ms.**

Kalau IPv6 butuh 500 ms, pada milidetik ke-310 browser sudah bisa memakai IPv4 dan membatalkan percobaan IPv6. Sekarang coba ganti waktu sambung IPv6 menjadi 280 ms.

{{< simulasi "balapip" "Siapa yang tersambung duluan?" "IPv6 mulai pada 0 ms. IPv4 baru mendapat giliran pada 250 ms dan bisa siap pada 310 ms. Jadi IPv6 yang siap pada 280 ms masih menang. Waktu diperlambat, dengan skala yang sama di kedua baris." >}}

Di pilihan 280 ms, IPv4 baru berjalan **30 ms** ketika IPv6 siap. Meski IPv4 cuma butuh 60 ms untuk tersambung, ia telanjur berangkat belakangan. Kalau IPv6 siap dalam 80 ms, browser bahkan tak perlu mencoba IPv4.

Angka 250 ms tadi adalah salah satu nilai awal yang disarankan [Happy Eyeballs versi 2 di RFC 8305 bagian 5](https://www.rfc-editor.org/rfc/rfc8305.html#section-5). Aplikasi bisa menyesuaikan jedanya. Urutan alamat juga bisa berbeda, misalnya karena [jawaban DNS datang pada waktu berbeda](https://www.rfc-editor.org/rfc/rfc8305.html#section-3).

## Berarti bukunya diunduh dua kali?

Yang tadi dicoba dua kali baru proses menyambung ke server. Dalam contoh HTTPS ini, setelah memilih satu koneksi TCP, browser melanjutkan negosiasi TLS lalu mengirim permintaan berkas buku lewat koneksi yang terpilih.

Itu juga alasan angka 310 ms tadi belum memberi tahu berapa lama buku selesai diunduh. Bahkan kalau IPv4 menang, yang kamu tahu baru sebatas koneksi mana yang siap lebih dulu untuk kunjungan itu. IPv6 di laptopmu bisa tetap berfungsi saat membuka situs lain.

Mau melihat cara kerja jaringan lewat animasi? Jelajahi [daftar video Amatiran](https://www.youtube.com/@amatiran_net/videos).
