---
title: "Bagaimana kamera dan ponsel bisa terhubung langsung dari dua jaringan berbeda?"
description: "Server STUN membantu perangkat mengetahui alamat yang terlihat dari luar. Alamat itu masih perlu diuji sebelum dipakai untuk mengirim gambar."
summary: "Server STUN membantu perangkat mengetahui alamat yang terlihat dari luar. Alamat itu masih perlu diuji sebelum dipakai untuk mengirim gambar."
weight: 2
categories: ["Edu"]
tags: ["P2P","STUN","NAT"]
date: 2026-11-17
publishDate: 2026-12-19
seri: cctv-iot-cgnat
topics: ["cctv-iot-cgnat"]
aliases: ["/artikel/cara-kerja-cctv-iot-cgnat/p2p-stun-hole-punching/"]
draft: false
coverArt: linkpic
---

Di rumah, kamera teras memakai alamat `192.168.1.30`. Di penginapan tempatmu bermalam, alamat yang sama bisa saja dipakai printer resepsionis. Menghubungi angka itu dari Wi-Fi penginapan tentu tidak akan membawamu ke teras rumah.

Namun, sejumlah aplikasi kamera menawarkan koneksi langsung antardua perangkat atau *peer-to-peer* (P2P). Lalu, alamat mana yang dipakai?

## Alamat yang terlihat dari luar rumah

Saat kamera mengirim data ke internet, router dapat mengganti alamat dan nomor port asalnya. Kamera mengetahui angka yang dipakainya di rumah, tetapi belum tentu tahu angka yang dilihat penerima.

Di sinilah [protokol STUN](https://www.rfc-editor.org/rfc/rfc8489.html#section-2) berguna. Kamera mengirim permintaan ke server STUN. Server membalas dengan informasi alamat IP dan port yang terlihat dari sisinya.

Misalnya kamera memakai port `5000` di rumah, sedangkan server menerima permintaan dari port `41000` pada alamat publik. Perbedaan itu memberi tahu kita bahwa ada penerjemahan port di sepanjang jalur.

{{< ilustrasi "p2p-stun-hole-punching" "Satu permintaan, dua nomor port" "Kamera mengirim dari port 5000. Server STUN melihat port 41000 setelah penerjemahan di jaringan." >}}

## Dari bertukar alamat sampai terhubung

Ponsel bisa melakukan pemeriksaan serupa. Dengan bantuan layanan penghubung, kedua perangkat bertukar alamat yang mungkin bisa dipakai untuk saling menjangkau.

Pada teknik yang disebut *UDP hole punching*, masing-masing mencoba mengirim paket keluar ke alamat pasangannya. Pengiriman itu dapat membentuk catatan sementara di kedua sisi. Jika aturan jaringan memungkinkan, paket dari pasangan bisa diterima. Setelah jalur tersebut berhasil diuji, gambar bisa dikirim langsung.

Di sini server tetap berperan saat mempertemukan perangkat, meskipun selanjutnya gambar tidak perlu melewati server itu.

{{< simulasi "stun" "Dari perkenalan ke jalur langsung" "Lingkaran hijau menandai data kamera, kotak biru menandai data HP. Saat layanan penghubung meneruskan alamat kamera ke HP, tandanya tetap lingkaran. Pada tahap uji, perhatikan kedua paket bergerak berlawanan arah." >}}

## Kenapa hasilnya bisa berbeda di jaringan lain?

Port `41000` tadi adalah hasil pengamatan saat kamera menghubungi server STUN. Sebagian perangkat NAT [memilih pemetaan berbeda sesuai tujuan](https://www.rfc-editor.org/rfc/rfc4787.html#section-4.1). Saat kamera menghubungi ponsel, nomor yang terlihat dari luar bisa berubah.

Karena itu, alamat hasil pengamatan tadi masih perlu diuji. Kalau jalur langsung gagal, aplikasi yang mendukungnya dapat beralih ke server perantara.

Untuk melihat peran STUN saat kamera terhubung ke ponsel, cari pembahasan CCTV di [daftar video Amatiran](https://www.youtube.com/@amatiran_net/videos).
