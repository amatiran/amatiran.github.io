---
title: "Kenapa sinyal Wi-Fi penuh tapi internet tetap lemot?"
description: "Bandingkan waktu balasan router dan tujuan di internet saat koneksi terasa lambat. Dua tes sederhana membantu menentukan bagian mana yang perlu diperiksa."
summary: "Bandingkan waktu balasan router dan tujuan di internet saat koneksi terasa lambat. Dua tes sederhana membantu menentukan bagian mana yang perlu diperiksa."
categories: ["Edu"]
tags: ["Wi-Fi","IPv4","Ping"]
date: 2026-12-20
publishDate: 2026-12-20
topics: ["ipv4"]
aliases: ["/artikel/cara-kerja-ipv4/wifi-penuh-internet-lemot/"]
draft: false
coverArt: routerpic
---

“Suaramu putus-putus. Bisa ulangi bagian terakhir?”

Kamu sedang presentasi lewat panggilan video. Di layar laptop, sinyal Wi-Fi penuh. Kamu juga bisa mendengar suara teman rapat dengan jelas. Lalu adikmu muncul dari kamar sebelah. Sejak sepuluh menit lalu, dia mengunggah video tugas sekolah dari laptopnya ke Google Drive lewat Wi-Fi rumah.

Kamu minta dia menjeda unggahan sebentar. Teman rapat langsung bisa mendengarmu lagi. Kenapa kegiatan di laptop adik bisa membuat suaramu terputus di laptop teman rapat?

## Dua laptop berbagi satu sambungan

Mikrofonmu mungkin merekam suara dengan baik. Masalahnya muncul saat aplikasi harus mengirim potongan suara itu ke teman rapat. Di rumah, paket suara dari laptopmu dan potongan video dari laptop adik melewati jalur keluar yang sama.

Misalnya, koneksi rumah bisa menerima data hingga 50 Mbps dan mengirim hingga 10 Mbps. Saat aplikasi adik mengirim video dengan kecepatan 9,5 Mbps, sisa kapasitas kirim saat itu hanya sekitar 0,5 Mbps. Kalau rapatmu juga perlu mengirim gambar dan suara sebesar 2 Mbps, total yang ingin dikirim mencapai 11,5 Mbps.

{{< ilustrasi "wifi-penuh-internet-lemot" "Saat dua laptop ingin mengirim 11,5 Mbps" "Jalur unggah hanya mampu melewatkan 10 Mbps. Jika kedua aplikasi terus mengirim dengan laju semula, dalam satu detik ada 1,5 megabit yang belum bisa lewat." >}}

Kalau ada 1,5 megabit data yang mengantre di depan paket suara dan router melayani paket sesuai urutan kedatangan, paket suara itu perlu menunggu 1,5 ÷ 10 = 0,15 detik. Itu tambahan 150 milidetik bahkan sebelum paket meninggalkan rumah. Begitu adikmu menjeda unggahan, jalur 10 Mbps tadi punya ruang untuk menguras antrean.

Bagi adikmu, tambahan waktu setengah detik mungkin tak terasa. Bagi peserta rapat, setengah detik bisa membuat dua orang saling menyela. Paket suara yang tiba setelah giliran putarnya bahkan bisa dilewatkan. [RFC 7567](https://www.rfc-editor.org/rfc/rfc7567.html#section-1) membahas mengapa antrean panjang bisa mengganggu aplikasi yang peka terhadap waktu.

## Kalau adik sedang mengunduh game, siapa yang terganggu?

Kali ini adik sudah selesai mengunggah tugas. Dia membuka aplikasi game dan pembaruan otomatis berjalan. Angka unduhnya terlihat kecil, cuma **6 MB/s**. Perhatikan huruf B besar. Satu byte berisi delapan bit, jadi 6 MB/s setara dengan 48 Mbps. Hampir seluruh kapasitas unduh 50 Mbps tadi sedang terpakai.

Sekarang gambar presentasi yang **kamu terima** bisa tersendat, meski teman rapat masih mendengarmu dengan lancar. Arah gangguan ini bisa jadi petunjuk awal. Kedua arah tetap saling memengaruhi karena unduhan juga perlu mengirim konfirmasi penerimaan data.

Coba batasi unduhan game ke 4 MB/s. Dalam contoh tadi, pemakaian turun menjadi sekitar 32 Mbps. Ada ruang sekitar 18 Mbps untuk perangkat lain jika sambungan memang mencapai 50 Mbps. Bandingkan kualitas rapat sebelum dan sesudahnya. Besarnya berkas game menentukan berapa lama unduhan berlangsung, sedangkan laju unduh menentukan berapa banyak kapasitas yang dipakai saat itu.

## Kalau paket internet dinaikkan ke 500 Mbps, apa yang berubah?

Bayangkan sekarang adikmu mengunduh game sendirian. Dari internet ke laptopnya, data melewati dua ruas pipa yang tersambung di router. Lebar pipa pertama mewakili kapasitas unduh dari provider. Lebar pipa kedua mewakili kemampuan Wi-Fi dari router ke laptop.

Mulanya kamu berlangganan **100 Mbps**. Wi-Fi rumah sanggup membawa 300 Mbps, tetapi data dari internet hanya bisa masuk hingga 100 Mbps. Memperlebar pipa di dalam rumah tidak akan membuat unduhan itu lebih cepat.

{{< ilustrasi "antrean-pipa" "Di mana aliran data menyempit?" "Ikuti aliran dari kiri ke kanan. Di atas, paket internet membatasi unduhan hingga 100 Mbps. Di bawah, paket sudah naik ke 500 Mbps, tetapi Wi-Fi yang sama membatasi unduhan hingga 300 Mbps. Lebar pipa menggambarkan kapasitas secara sederhana." >}}

Setelah kamu naik paket ke **500 Mbps**, unduhan bisa lebih cepat. Namun, semua data yang sampai ke laptop tetap harus melewati Wi-Fi 300 Mbps. Sekarang ruas kedua yang menjadi pembatas atau *bottleneck*. Selisih 200 Mbps itu kapasitas yang belum dimanfaatkan laptop, bukan data yang hilang. Perangkat lain yang tersambung lewat kabel LAN masih bisa memakai sebagian kapasitas tersebut.

Dalam contoh ini, 300 Mbps adalah kemampuan transfer yang bisa dicapai Wi-Fi ke laptop. Kalau angka **300 Mbps** kamu baca di kotak router, itu biasanya laju sambungan Wi-Fi maksimum secara teori. [Penjelasan TP-Link tentang kecepatan Wi-Fi](https://www.tp-link.com/latam/support/faq/2435/) membahas mengapa hasil unduh nyata bisa lebih rendah.

Untuk mencari letak batasnya, coba unduh lewat Wi-Fi dari dekat router, lalu ulangi lewat kabel dengan port gigabit di kedua ujung. Gunakan laptop dan server yang sama saat perangkat lain sedang sepi. Kalau lewat kabel hasilnya mendekati 500 Mbps tetapi lewat Wi-Fi hanya 180 Mbps, periksa kemampuan Wi-Fi router dan laptop sebelum menaikkan paket lagi.

## Kenapa ikon Wi-Fi tetap penuh?

Ikon itu menggambarkan kuatnya sinyal dari titik akses Wi-Fi ke laptop. Bahkan kalau laptop adik memakai kabel LAN, unggahannya tetap bisa memenuhi sambungan internet rumah tanpa mengubah kuat sinyal di laptopmu.

Ada juga perebutan waktu di udara. Misalnya, laptopmu dan TV di ruang tengah memakai kanal Wi-Fi yang sama. Saat TV memutar film dari penyimpanan lokal lewat Wi-Fi, perangkat harus bergantian memakai kanal meski film itu sama sekali tidak melewati sambungan internet. Jaringan tetangga yang terdengar di kanal yang sama juga bisa membuat perangkat menunggu.

Bagaimana membedakan waktu tunggu di sekitar laptop dari waktu tunggu di perjalanan menuju internet?

## Coba dua tes dari laptop Windows

Di **Command Prompt**, jalankan `ipconfig`. Cari bagian Wi-Fi yang aktif, lalu catat alamat IPv4 di baris **Default Gateway**. Misalnya, alamat router kamu `192.168.1.1`.

Buka dua jendela Command Prompt. Jalankan satu perintah di tiap jendela hampir bersamaan. Ganti alamat pada perintah pertama sesuai hasil di laptopmu.

```bat
ping -n 20 192.168.1.1
```

```bat
ping -n 20 1.1.1.1
```

Perintah pertama mengukur waktu pergi pulang ke router, sedangkan yang kedua menuju alamat di internet. Catat waktu rata-rata dan jumlah paket yang hilang di akhir tes. Ulangi saat adik melanjutkan unggahan video.

Misalnya, kamu mendapat hasil seperti ini.

| Tujuan | Saat sepi | Saat mengunggah |
| --- | ---: | ---: |
| Router rumah | 2 ms | 3 ms |
| Tujuan internet | 24 ms | 380 ms |

Waktu ke router hampir sama. Sebaliknya, balasan dari internet kini butuh lebih dari sepertiga detik. Coba jeda unggahan dan ulangi tes. Kalau hasilnya kembali mendekati 24 ms dan rapat lancar, coba batasi kecepatan unggah di aplikasi yang dipakai adik jika tersedia, atau lanjutkan unggahan setelah rapat.

## Bagaimana kalau balasan router juga melambat?

Kalau ada kabel LAN, sambungkan laptop ke router dan matikan Wi-Fi laptop sementara. Ulangi tes dengan beban yang sama. Kalau lewat kabel hasilnya stabil, periksa kondisi Wi-Fi di tempat kamu biasa bekerja.

Ada perangkat yang membatasi atau mengabaikan permintaan `ping`. Kalau satu tujuan selalu diam bahkan saat rapat lancar, kamu belum punya angka pembanding untuk tujuan itu. Dan kalau kedua tes terlihat baik tetapi hanya satu aplikasi yang tersendat, periksa statistik panggilan di aplikasi tersebut. Jalur ke server rapat bisa berbeda dari jalur ke `1.1.1.1`.
