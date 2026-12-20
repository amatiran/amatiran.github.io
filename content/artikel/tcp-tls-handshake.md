---
title: "Apa bedanya TCP dan TLS saat browser membuka situs?"
description: "TCP mengatur pengiriman data secara berurutan. TLS membantu browser memeriksa identitas server dan melindungi isi percakapan."
summary: "TCP mengatur pengiriman data secara berurutan. TLS membantu browser memeriksa identitas server dan melindungi isi percakapan."
weight: 2
categories: ["Edu"]
tags: ["TCP","TLS","HTTPS"]
date: 2026-12-11
publishDate: 2026-12-19
seri: url-browser
topics: ["url-browser"]
aliases: ["/artikel/cara-kerja-url-browser/tcp-tls-handshake/"]
draft: false
coverArt: keypic
---

Pernah membuka situs lewat Wi-Fi hotel lalu mendapat peringatan bahwa sertifikatnya tidak cocok? Pesan itu bisa muncul ketika perangkatmu sebenarnya sudah berhasil berbicara dengan sebuah server. Yang masih diragukan browser adalah identitas pihak di seberang.

Pada sambungan HTTPS baru yang memakai HTTP/2, ada dua proses yang membantu menjelaskan kejadian ini.

## Apa yang disepakati lewat TCP?

TCP menyediakan aliran data yang berurutan. Sebelum pertukaran data berlangsung, kedua pihak perlu menyepakati posisi awal untuk menghitung urutan data dari masing-masing arah. Proses awal ini dikenal sebagai *three-way handshake*.

1. Perangkatmu mengirim **SYN** beserta nomor urut awalnya.
2. Server membalas dengan **SYN-ACK**, mengakui nomor dari perangkatmu dan memberikan nomor urut awalnya sendiri.
3. Perangkatmu mengirim **ACK** untuk mengonfirmasi jawaban server.

Selama koneksi berlangsung, nomor urut membantu penerima menyusun data yang datang tidak berurutan. Data yang hilang bisa dikirim ulang. [Spesifikasi TCP](https://www.rfc-editor.org/rfc/rfc9293.html#section-3.5) memuat contoh pertukaran ketiga pesan ini.

{{< ilustrasi "tcp-tls-handshake" "Tiga pesan pembuka TCP" "Perangkat memulai sambungan, server menjawab, lalu perangkat mengonfirmasi. Pemeriksaan sertifikat dilakukan lewat TLS." >}}

## Mengapa masih perlu sertifikat?

Saat menyiapkan TLS, browser memeriksa apakah nama situs cocok dengan sertifikat, apakah sertifikat masih berlaku, dan apakah rantai penerbitnya bisa dipercaya. Server juga membuktikan bahwa ia menguasai kunci yang sesuai. Kedua pihak membentuk kunci sesi untuk melindungi data yang akan dikirim.

Kalau nama situs tidak cocok, sambungan TCP yang lancar tetap tidak cukup untuk memastikan identitas server. Itu sebabnya peringatan sertifikat perlu ditanggapi serius. Hindari memasukkan kata sandi atau data pribadi selama peringatan belum teratasi.

Ada batas lain yang penting. Situs dengan ejaan mirip toko langgananmu bisa memiliki sertifikat sah untuk domainnya sendiri. Seperti dijelaskan dalam [panduan TLS dari MDN](https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Transport_Layer_Security), identitas yang diperiksa berkaitan dengan nama domain. Tetap baca alamatnya sebelum masuk ke akun.

{{< simulasi "tls" "Dari SYN sampai permintaan HTTPS" "Contoh sambungan baru dengan TCP dan TLS 1.3. Browser memeriksa identitas server sebelum mengirim permintaan halaman. Beberapa pesan TLS digabung agar urutannya mudah diikuti." >}}

Untuk melihat pertukaran pesan saat browser membuka situs, cari pembahasan HTTPS di [daftar video Amatiran](https://www.youtube.com/@amatiran_net/videos).
