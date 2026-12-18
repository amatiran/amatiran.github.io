---
title: "Mengapa alamat IP di ponsel berbeda dari yang terlihat di internet?"
description: "Pengaturan Wi-Fi, halaman router, dan situs pengecek IP bisa menampilkan tiga alamat berbeda. Masing-masing melihat bagian jaringan yang berbeda."
summary: "Pengaturan Wi-Fi, halaman router, dan situs pengecek IP bisa menampilkan tiga alamat berbeda. Masing-masing melihat bagian jaringan yang berbeda."
weight: 30
draft: false
linkTitle: "Jaringan IPv4"
topic: ipv4
---

Di pengaturan Wi-Fi, alamat IPv4 ponselmu tertulis `192.168.1.20`. Ketika kamu membuka situs pengecek IP, angka yang muncul sama sekali berbeda. Laptop di meja sebelah justru menampilkan hasil yang sama dengan ponselmu.

Kedua angka itu bisa sama-sama benar. Pengaturan Wi-Fi menunjukkan alamat yang dipakai ponsel di jaringan rumah. Situs pengecek IP menunjukkan alamat asal yang dilihat server saat menerima permintaanmu.

## Alamat di dalam rumah

IPv4 ditulis dalam empat kelompok angka. [Batas 255 di setiap kelompok]({{< relref "/artikel/cara-kerja-ipv4/ipv4-32bit.md" >}}) berasal dari cara komputer menyimpan alamat tersebut. Sebagian rentang alamat sengaja disediakan agar bisa digunakan kembali di banyak jaringan.

Itu sebabnya [ponselmu dan ponsel tetangga bisa mendapat alamat yang sama]({{< relref "/artikel/cara-kerja-ipv4/publik-privat-dhcp.md" >}}). Selama berada di dua jaringan privat yang terpisah, keduanya tidak saling berebut alamat.

Di samping alamat ponsel, kamu mungkin melihat angka seperti `/24`. Informasi ini membantu perangkat menentukan [kapan data bisa dikirim langsung ke printer dan kapan perlu melewati router]({{< relref "/artikel/cara-kerja-ipv4/subnet-24-25.md" >}}).

## Alamat yang dilihat situs

Saat ponsel dan laptop membuka situs yang sama lewat IPv4, router bisa mengganti alamat asal keduanya dengan satu alamat keluar. Agar balasan tidak tertukar, router menyimpan [catatan alamat dan nomor port untuk setiap koneksi]({{< relref "/artikel/cara-kerja-ipv4/router-nat-cgnat.md" >}}).

Ada kalanya alamat di sisi luar router pun masih berbeda dari hasil pengecekan di internet. Operator mungkin melakukan penerjemahan alamat sekali lagi. [Contoh perjalanan satu paket melewati dua lapis NAT]({{< relref "/artikel/cara-kerja-ipv4/rangkuman-ipv6.md" >}}) menunjukkan di mana perubahan itu terjadi.

Saat membandingkan angka di perangkatmu, pastikan keduanya sama-sama IPv4 dan berasal dari sambungan yang sama. VPN, misalnya, bisa membuat situs melihat alamat server VPN yang kamu pakai.

Untuk melihat aliran paket di jaringan rumah, cari pembahasan IPv4 di [daftar video Amatiran](https://www.youtube.com/@amatiran_net/videos).
