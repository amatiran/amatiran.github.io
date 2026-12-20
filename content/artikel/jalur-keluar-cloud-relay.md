---
title: "Mengapa notifikasi CCTV tiba lebih dulu daripada tayangan langsung?"
description: "Pesan bahwa ada gerakan bisa langsung sampai ke ponsel ketika aplikasi masih menunggu gambar. Keduanya dapat dikirim melalui sambungan yang berbeda."
summary: "Pesan bahwa ada gerakan bisa langsung sampai ke ponsel ketika aplikasi masih menunggu gambar. Keduanya dapat dikirim melalui sambungan yang berbeda."
weight: 1
categories: ["Edu"]
tags: ["CCTV","IoT","CGNAT"]
date: 2026-11-16
publishDate: 2026-12-19
seri: cctv-iot-cgnat
topics: ["cctv-iot-cgnat"]
aliases: ["/artikel/cara-kerja-cctv-iot-cgnat/jalur-keluar-cloud-relay/"]
draft: false
coverArt: campic
---

Ponsel bergetar. Ada gerakan di depan pagar. Begitu notifikasi diketuk, aplikasi CCTV terbuka, tetapi gambar halaman rumah masih belum muncul.

Ada dua pekerjaan yang terjadi di sini. Kamera atau layanan pembuatnya perlu mengirim kabar bahwa sebuah peristiwa baru saja terjadi. Ketika kamu membuka aplikasi, perangkat juga perlu menyiapkan aliran gambar yang terus diperbarui.

## Apa yang dilakukan kamera saat teras sepi?

Pada salah satu rancangan yang umum, kamera menghubungi server pembuatnya saat tersambung ke Wi-Fi. Karena kamera yang memulai komunikasi, router rumah dan perangkat CGNAT operator dapat meneruskan balasan melalui catatan koneksi yang sudah terbentuk.

Sebagian perangkat rumah pintar memakai protokol MQTT untuk bertukar pesan dengan server yang disebut *broker*. Dalam percakapan yang sedang sepi, perangkat bisa mengirim pesan kecil secara berkala untuk memastikan sambungan masih aktif. [Dokumentasi MQTT dari AWS IoT](https://docs.aws.amazon.com/iot/latest/developerguide/mqtt.html) menjelaskan bagaimana batas waktu *keep alive* dipakai untuk mengenali perangkat yang terputus.

Melalui sambungan seperti ini, layanan dapat menerima kabar tentang gerakan di teras, lalu mengirim pemberitahuan ke ponsel. Pada model tertentu, sambungan yang sama juga bisa membawa perintah untuk menggerakkan kamera.

{{< ilustrasi "jalur-keluar-cloud-relay" "Ketika ada gerakan di teras" "Notifikasi membawa satu kabar. Untuk menonton langsung, ponsel perlu menerima gambar baru terus-menerus." >}}

## Apa yang ditunggu saat kita mengetuk notifikasi?

Untuk menonton kondisi pagar saat ini, aplikasi perlu menerima aliran gambar dari kamera. Dalam [contoh implementasi kamera Tuya](https://developer.tuya.com/en/docs/app-development/streaming?id=Kceuftys3the1), aplikasi membentuk koneksi dengan kamera sebelum memulai tayangan langsung. Sistem lain bisa memakai server perantara untuk meneruskan gambar.

Waktu yang dibutuhkan bergantung pada pembentukan sambungan, kondisi jaringan, dan kesiapan kamera mengirim gambar. Notifikasi yang sudah sampai hanya memberi tahu bahwa kabar tentang gerakan berhasil dikirim. Kualitas tayangan langsung masih bergantung pada jalur yang dipakai saat kamu membukanya.

Lihat alur komunikasi kamera dan ponsel dalam pembahasan CCTV di [kanal video Amatiran](https://www.youtube.com/@amatiran_net/videos).
