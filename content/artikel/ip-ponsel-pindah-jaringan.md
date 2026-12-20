---
title: "Kenapa alamat IP HP berubah saat pindah jaringan?"
description: "Ikuti satu ponsel dari rumah ke kedai lalu ke jaringan seluler. Lihat kapan alamat IPv4 lokal berubah dan apa yang terlihat oleh situs tujuan."
summary: "Ikuti satu ponsel dari rumah ke kedai lalu ke jaringan seluler. Lihat kapan alamat IPv4 lokal berubah dan apa yang terlihat oleh situs tujuan."
categories: ["Edu"]
tags: ["IPv4","DHCP","Wi-Fi"]
date: 2026-12-19
publishDate: 2026-12-20
topics: ["ipv4"]
aliases: ["/artikel/cara-kerja-ipv4/ip-ponsel-pindah-jaringan/"]
draft: false
coverArt: serverpic
---

Di rumah, kamu mengetik `http://192.168.1.35:8080` di browser laptop untuk membuka aplikasi berbagi berkas yang sedang berjalan di HP. Begitu sampai di kedai, kamu menyambungkan keduanya ke Wi-Fi yang sama dan mencoba alamat tadi. Halamannya tak kunjung terbuka.

Saat kamu melihat detail Wi-Fi di HP, angkanya sudah menjadi `10.0.0.8`. Padahal kartu SIM yang terpasang masih sama.

## Alamat itu berlaku di mana?

Di rumah, layanan [DHCP membagikan alamat IPv4]({{< relref "/artikel/publik-privat-dhcp.md" >}}) dari persediaan milik jaringan rumah. Misalnya, router memakai `192.168.1.1` dan meminjamkan `192.168.1.35` ke HP kamu.

Di kedai, pengelolanya memilih rentang lain. Router memakai `10.0.0.1` dan HP mendapat `10.0.0.8`. Masa pinjam alamat di rumah mungkin masih tersisa beberapa jam. Namun, router kedai tidak ikut membuat kesepakatan itu.

{{< ilustrasi "ip-ponsel-pindah-jaringan" "Satu HP sepanjang hari" "Saat kembali ke rumah, HP bisa mendapat alamat semula jika masih tersedia. Angka terakhirnya tidak harus selalu berubah." >}}

Kalau kedua router kebetulan memakai rentang yang sama, HP bahkan bisa mendapat `192.168.1.35` di kedua tempat. Di kedai, alamat itu juga bisa saja sudah dipakai perangkat orang lain. Jadi, periksa alamat yang ditampilkan aplikasi sebelum mencoba menghubungkannya lagi. Sebagian Wi-Fi tamu juga membatasi komunikasi antarperangkat meski keduanya bisa mengakses internet.

## Ke mana laptop mengirim permintaan tadi?

Misalkan laptopmu mendapat `10.0.0.9/24` di kedai. Dengan [batas jaringan /24]({{< relref "/artikel/subnet-24-25.md" >}}), laptop menganggap alamat yang diawali `10.0.0` berada di jaringan lokal.

| Alamat yang kamu buka | Keputusan laptop |
| --- | --- |
| `http://192.168.1.35:8080` | Di luar jaringan kedai. Tanpa rute khusus, permintaan diteruskan ke router. |
| `http://10.0.0.8:8080` | Di jaringan lokal. Laptop mencoba menghubungi HP secara langsung. |

Angka `8080` adalah nomor port tempat aplikasi menunggu permintaan. Contoh ini mengandaikan aplikasi tetap memakai port yang sama. Kalau aplikasi menampilkan nomor baru, salin seluruh alamatnya.

Router kedai tidak tahu bahwa `192.168.1.35` pernah dipakai HP kamu di rumah. Sementara itu, mengetik alamat baru hanya akan berhasil kalau aplikasi masih berjalan dan kedua perangkat diizinkan saling terhubung. Untuk mencoba berbagi berkas, gunakan jaringan pribadi yang kamu percayai.

## Kalau Wi-Fi dimatikan, alamat mana yang dipakai?

Ketika kamu beralih ke data seluler, lalu lintas internet lewat jaringan operator. Sambungan seluler punya pengaturan alamat sendiri. Alamat Wi-Fi kedai tadi tidak ikut dipakai untuk mengirim data lewat jaringan seluler.

Sekarang bayangkan kamu membuka situs pengecek IP. Situs itu melihat alamat asal permintaan yang sampai kepadanya. Pada jaringan IPv4 yang memakai [penerjemahan alamat atau NAT]({{< relref "/artikel/router-nat-cgnat.md" >}}), banyak HP bisa terlihat memakai satu alamat publik. Kalau VPN aktif, yang terlihat bisa jadi alamat server VPN.

Bayangkan laptop tetap tersambung ke Wi-Fi kedai sementara HP beralih ke data seluler. Keduanya masih bisa membuka situs yang sama. Namun, mengetik IP publik yang muncul di situs pengecek IP ke browser laptop tidak otomatis menghubungkanmu ke aplikasi di HP. Pada jaringan yang memakai NAT, router perlu tahu [perangkat dan port tujuan]({{< relref "/artikel/router-nat-cgnat.md" >}}) untuk meneruskan paket.

{{< simulasi "roaming" "Satu HP, tiga jaringan" "Ikuti perubahan alamat lokal dan alamat yang terlihat oleh situs melalui IPv4. Contoh ini memakai NAT tanpa VPN. Angka di jaringan seluler dan alamat publik hanya ilustrasi." >}}

## Coba pindah ruangan dulu

Kalau di rumah ada dua titik akses Wi-Fi yang melayani jaringan lokal yang sama, coba catat **alamat IPv4** dan **gateway** di dekat titik akses pertama. Berjalanlah ke dekat titik akses kedua, lalu periksa lagi setelah HP berpindah sambungan.

Kedua angka itu bisa tetap sama walaupun pemancar yang melayani HP sudah berganti. Bandingkan dengan hasil saat kamu tersambung ke jaringan lain. Itu sebabnya berpindah dari ruang tamu ke kamar bisa memberi hasil berbeda dari berpindah ke kedai di sebelah rumah.
