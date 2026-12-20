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

## Ke mana perginya 1,5 megabit yang belum lewat?

Bayangkan dua laptop tadi menuangkan air ke satu bak. Air masuk sebanyak 11,5 liter per detik, sedangkan pipa di dasar bak hanya bisa mengalirkan 10 liter per detik. Meski air terus mengalir keluar, permukaan air di bak naik.

Misalkan bak yang awalnya kosong hanya muat 3 liter. Setelah satu detik, bak sudah terisi separuh. Dua detik kemudian, berapa banyak air yang tumpah?

{{< ilustrasi "antrean-pipa" "Saat air masuk lebih cepat daripada air keluar" "Setiap liter mewakili satu megabit data. Bak menampung paket yang menunggu giliran, pipa membatasi laju unggah, dan air yang tumpah menggambarkan paket yang dibuang." >}}

Pada akhir detik kedua, bak tepat penuh. Selama detik ketiga, 1,5 liter air tumpah. Di router atau modem, paket suara bisa terlambat **bahkan sebelum antrean penuh**. Kalau ada 1,5 megabit data di depannya dan semua paket dilayani sesuai urutan kedatangan, paket itu harus menunggu 1,5 ÷ 10 = 0,15 detik atau 150 milidetik.

Angka tadi mengandaikan kedua laptop terus mengirim dengan laju tetap. Dalam praktiknya, aplikasi bisa memperlambat pengiriman. Saat adikmu menjeda unggahan, hanya tersisa 2 Mbps dari rapatmu. Jalur 10 Mbps tadi pun punya ruang untuk menguras antrean.

Bagi adikmu, tambahan waktu setengah detik mungkin tak terasa. Bagi peserta rapat, setengah detik bisa membuat dua orang saling menyela. Paket suara yang tiba setelah giliran putarnya bahkan bisa dilewatkan. [RFC 7567](https://www.rfc-editor.org/rfc/rfc7567.html#section-1) membahas mengapa antrean panjang bisa mengganggu aplikasi yang peka terhadap waktu.

## Kalau adik sedang mengunduh game, siapa yang terganggu?

Kali ini adik sudah selesai mengunggah tugas. Dia membuka aplikasi game dan pembaruan otomatis berjalan. Angka unduhnya terlihat kecil, cuma **6 MB/s**. Perhatikan huruf B besar. Satu byte berisi delapan bit, jadi 6 MB/s setara dengan 48 Mbps. Hampir seluruh kapasitas unduh 50 Mbps tadi sedang terpakai.

Sekarang gambar presentasi yang **kamu terima** bisa tersendat, meski teman rapat masih mendengarmu dengan lancar. Arah gangguan ini bisa jadi petunjuk awal. Kedua arah tetap saling memengaruhi karena unduhan juga perlu mengirim konfirmasi penerimaan data.

Coba batasi unduhan game ke 4 MB/s. Dalam contoh tadi, pemakaian turun menjadi sekitar 32 Mbps. Ada ruang sekitar 18 Mbps untuk perangkat lain jika sambungan memang mencapai 50 Mbps. Bandingkan kualitas rapat sebelum dan sesudahnya. Besarnya berkas game menentukan berapa lama unduhan berlangsung, sedangkan laju unduh menentukan berapa banyak kapasitas yang dipakai saat itu.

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
