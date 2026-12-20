---
title: "Bagaimana panggilan video tetap tersambung saat koneksi langsung gagal?"
description: "WebRTC bisa menguji beberapa jalur untuk menghubungkan dua perangkat. TURN menyediakan perantara ketika keduanya sulit saling menjangkau."
summary: "WebRTC bisa menguji beberapa jalur untuk menghubungkan dua perangkat. TURN menyediakan perantara ketika keduanya sulit saling menjangkau."
weight: 3
categories: ["Edu"]
tags: ["TURN","ICE","WebRTC"]
date: 2026-11-18
publishDate: 2026-12-19
seri: cctv-iot-cgnat
topics: ["cctv-iot-cgnat"]
aliases: ["/artikel/cara-kerja-cctv-iot-cgnat/turn-ice-video-call/"]
draft: false
coverArt: linkpic
---

Dari rumah, panggilan ke temanmu tersambung dengan cepat. Saat memakai Wi-Fi kantor, kamu harus menunggu lebih lama sebelum wajahnya muncul. Padahal aplikasi dan orang yang ditelepon sama.

Salah satu hal yang berubah adalah jalur yang tersedia bagi kedua perangkat. Dalam sistem yang memakai WebRTC, aplikasi bisa mengumpulkan beberapa pilihan alamat sebelum menentukan jalur untuk mengirim suara dan gambar.

## Pilihan yang tersedia

| Jenis alamat | Kapan bisa dipakai? |
| --- | --- |
| Alamat lokal | Dua perangkat berada di jaringan yang memungkinkan komunikasi langsung. |
| Alamat yang diketahui lewat STUN | Kedua perangkat bisa saling menjangkau melalui pemetaan alamat di router. |
| Alamat perantara TURN | Koneksi langsung sulit dibuat, tetapi kedua pihak bisa menjangkau server perantara. |

Misalnya router memilih port luar `51000` saat ponsel menghubungi server STUN. Ketika ponsel mencoba menghubungi perangkat temanmu, router memakai port `62000`. Kalau perangkat temanmu masih mencoba alamat dengan nomor lama, paketnya mungkin tidak sampai.

[TURN](https://www.rfc-editor.org/rfc/rfc8656.html#section-3) menyediakan alamat di server yang bisa meneruskan paket. Perjalanannya jadi melibatkan satu pihak tambahan, tetapi panggilan bisa tetap berlangsung.

{{< ilustrasi "turn-ice-video-call" "Dua jalur untuk satu panggilan" "ICE bisa menguji jalur langsung dan jalur melalui server TURN. Pada jalur kedua, server ikut meneruskan data." >}}

## Siapa yang menentukan jalurnya?

Prosedur bernama [ICE](https://www.rfc-editor.org/rfc/rfc8445.html#section-2) memasangkan pilihan alamat dari kedua sisi, mengurutkannya berdasarkan prioritas, lalu menguji pasangan yang bisa dipakai. Jalur melalui perantara dapat disiapkan sejak awal, sehingga aplikasi tidak harus menunggu semua upaya langsung gagal sebelum menyiapkan alternatif.

Proses serupa bisa dipakai dalam tayangan CCTV yang menggunakan WebRTC. Masing-masing produsen dapat memilih rancangan lain.

Lama menunggu saja tidak cukup untuk menebak apakah sebuah panggilan memakai TURN. Kualitas sinyal dan waktu yang dibutuhkan perangkat untuk menyiapkan kamera juga memengaruhi kapan gambar pertama muncul.

## Jalur sudah tersambung, kenapa suara masih terputus?

Misalkan aplikasi menerima tiga potongan suara yang dikirim berselang 20 milidetik. Potongan pertama tiba tepat waktu, yang kedua terlambat 60 milidetik, dan yang ketiga malah datang lebih dulu. Perubahan waktu tempuh antarpaket ini disebut *jitter*.

Aplikasi bisa menampung suara sebentar agar sempat menyusun urutannya sebelum diputar. Kalau waktu tunggu terlalu pendek, potongan yang terlambat bisa terlewat. Kalau terlalu panjang, kamu dan lawan bicara harus menunggu lebih lama untuk mendengar jawaban masing-masing.

{{< simulasi "jitter" "Paket kedua datang paling akhir" "Bandingkan waktu tunggu 20 dan 80 milidetik. Menunggu lebih lama memberi kesempatan paket kedua tiba sebelum diputar, tetapi suara juga terdengar lebih lambat." >}}

Kalau gangguan muncul setiap kali keluarga mengunggah video, coba [bandingkan waktu balasan router dan internet]({{< relref "/artikel/wifi-penuh-internet-lemot.md" >}}). Antrean di rumah bisa memengaruhi panggilan lewat kedua jalur tadi.

Untuk melihat perbedaan jalur langsung dan jalur perantara, cari pembahasan TURN dan ICE di [kanal video Amatiran](https://www.youtube.com/@amatiran_net/videos).
