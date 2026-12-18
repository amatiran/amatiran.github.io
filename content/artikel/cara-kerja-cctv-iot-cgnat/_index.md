---
title: "Bagaimana CCTV rumah bisa dipantau dari luar meski memakai CGNAT?"
description: "Kamera bisa lebih dulu menghubungi layanan pembuatnya. Setelah itu, perintah dan gambar dapat menempuh jalur yang berbeda untuk sampai ke ponsel."
summary: "Kamera bisa lebih dulu menghubungi layanan pembuatnya. Setelah itu, perintah dan gambar dapat menempuh jalur yang berbeda untuk sampai ke ponsel."
weight: 35
draft: false
linkTitle: "CCTV & IoT"
topic: cctv-iot-cgnat
---

Ada pemberitahuan gerakan di teras. Kamu membuka aplikasi CCTV dari luar kota dan mendapati seekor kucing sedang mencari posisi tidur di jok motor.

Padahal sambungan internet rumah memakai CGNAT. Alamat IPv4 publik yang terlihat dari luar dipakai bersama pelanggan lain. Kamu juga tidak pernah mengatur router agar meneruskan permintaan dari internet ke kamera.

Kuncinya ada pada urutan kejadian. Kamu baru saja membuka aplikasi, tetapi kamera di teras mungkin sudah menghubungi server sejak pagi.

## Sambungan dari dalam rumah

Ketika kamera menghubungi server, perangkat jaringan di rumah dan operator membuat catatan yang memungkinkan balasan kembali ke kamera. Pada sebagian sistem, sambungan ini dipertahankan agar [perintah dari aplikasi bisa diteruskan ke kamera]({{< relref "/artikel/cara-kerja-cctv-iot-cgnat/jalur-keluar-cloud-relay.md" >}}).

Saat kamu meminta tayangan langsung, ada beberapa kemungkinan. Aplikasi bisa mencoba [membentuk hubungan langsung dengan kamera]({{< relref "/artikel/cara-kerja-cctv-iot-cgnat/p2p-stun-hole-punching.md" >}}). Kalau kondisi jaringan tidak memungkinkan, [server perantara bisa meneruskan gambar]({{< relref "/artikel/cara-kerja-cctv-iot-cgnat/turn-ice-video-call.md" >}}).

Dari tampilan aplikasi saja, kita sering sulit mengetahui jalur mana yang sedang dipakai.

## Siapa yang bisa melihat gambar teras?

Ada perbedaan antara meneruskan data dan membaca isi data. Untuk menilai privasi kamera, cari tahu [di mana enkripsi berakhir dan siapa yang memegang kuncinya]({{< relref "/artikel/cara-kerja-cctv-iot-cgnat/privasi-e2ee-menuju-ipv6.md" >}}). Tayangan langsung, rekaman tersimpan, dan cuplikan notifikasi bisa memiliki perlindungan berbeda.

Kalau kamu menyimpan rekaman di komputer rumah dan ingin membukanya lewat ponsel pribadi, ada pilihan lain. [Perbandingan tunnel dan VPN]({{< relref "/artikel/cara-kerja-cctv-iot-cgnat/reverse-tunnel-mesh-vpn.md" >}}) membahas dua cara mengakses layanan sendiri tanpa bergantung pada alamat IPv4 publik khusus untuk rumahmu.

Untuk melihat jalur koneksi dari teras ke ponsel, cari pembahasan CCTV dan CGNAT di [daftar video Amatiran](https://www.youtube.com/@amatiran_net/videos).
