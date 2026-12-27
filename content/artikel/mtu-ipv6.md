---
title: "Koneksi IPv6 sudah tersambung, kok unggah foto malah macet?"
ogTitle: "Kenapa unggah foto lewat IPv6 bisa macet?"
description: "Paket kecil bisa lewat, paket besar tersangkut di router. Coba simulasi MTU IPv6 untuk melihat kenapa pesan Packet Too Big penting saat mengunggah foto."
summary: "Selisih 100 byte saja bisa membuat laptop berulang kali mengirim paket yang tak pernah sampai."
categories: ["Edu"]
tags: ["IPv6", "MTU", "ICMPv6", "TCP"]
date: 2026-12-27
topics: ["jaringan"]
draft: false
coverArt: routerpic
---

Kamu membuka formulir pendaftaran, mengetik nama, lalu menekan tombol simpan. Berhasil. Begitu giliran mengunggah pasfoto, indikatornya berhenti bergerak. Padahal ukuran foto cuma 200 KB, jauh di bawah batas 2 MB yang tertulis di formulir.

Ada batas lain yang tak tercantum di sana. **Setiap sambungan di sepanjang perjalanan punya batas ukuran satu paket.** Kalau paket terlalu besar dan kabar tentang batas itu tak sampai ke laptop, unggahan bisa macet meski koneksi sudah terbentuk.

## Kenapa nama bisa disimpan?

Misalkan browsermu terhubung ke server lewat IPv6 dan TCP. Paket-paket kecil saat [membuka koneksi TCP]({{< relref "/artikel/tcp-tls-handshake.md" >}}) bisa lewat. Anggap saja semua paket yang dikirim laptop sampai selesai menyimpan nama juga muat di sepanjang jalur.

Begitu kamu memilih foto, ada cukup banyak data untuk mengisi beberapa paket sampai penuh. Laptop mengirim satu paket IPv6 berukuran 1.500 byte. Sambungan pertama sanggup membawanya. Di router berikutnya, paket itu harus melewati sambungan yang cuma bisa membawa 1.400 byte per paket.

{{< ilustrasi "batas-mtu" "Batas terkecil di sepanjang jalur" "Dari laptop ke router, MTU sebesar 1.500 byte. Dari router ke server, MTU turun menjadi 1.400 byte. Paket 1.500 byte kelebihan 100 byte di sambungan kedua." >}}

Batas ini disebut *Maximum Transmission Unit* atau **MTU**. Nilai terkecil sepanjang jalur ke tujuan disebut *Path MTU*. Angka di gambar sudah menghitung kepala paket IPv6 beserta isinya. Jadi kalau batasnya 1.400 byte, sebagian ruang itu masih dipakai untuk informasi pengiriman seperti alamat IPv6 dan nomor urut TCP.

Lalu, apa router tinggal memotong kelebihan 100 byte tadi dan mengirimnya belakangan?

## Siapa yang harus mengecilkan paket?

Di IPv6, [router di tengah jalan tidak memecah paket](https://www.rfc-editor.org/rfc/rfc8200.html#section-5). Router membuang **seluruh** paket tadi, lalu mengirim pesan ICMPv6 bernama *Packet Too Big* ke pengirimnya. Pesan itu ikut membawa angka yang dibutuhkan laptop, yaitu MTU sambungan keluar sebesar **1.400 byte**.

Setelah memeriksa bahwa pesan itu memang terkait dengan paket yang dikirimnya, laptop memperbarui perkiraan batas ke server. TCP bisa membagi ulang data yang belum sampai ke dalam paket yang lebih kecil. Cara mencari batas sepanjang jalur ini disebut *Path MTU Discovery*.

Bayangkan paket seperti muatan yang harus melewati dua gerbang. **Tinggi muatan mewakili ukuran paket dalam byte**. Tinggi gerbang menunjukkan ukuran maksimum yang bisa lewat. Gerbang yang lebih rendah membatasi ukuran satu paket, bukan jumlah data yang bisa dikirim per detik.

Dalam contoh sederhana ini, tiap paket memakai 40 byte untuk header IPv6 dan 20 byte untuk header TCP, tanpa opsi atau header tambahan. Paket 1.500 byte tadi membawa 1.440 byte data. Saat batasnya turun, laptop bisa mengemas data yang sama seperti ini.

| Paket baru | Data | Header | Ukuran paket |
| --- | ---: | ---: | ---: |
| A | 1.340 byte | 60 byte | 1.400 byte |
| B | 100 byte | 60 byte | 160 byte |

{{< simulasi "mtu" "Bisakah paket melewati kedua gerbang?" "Kotak biru membawa data foto. Tanda silang berarti seluruh paket dibuang. Lingkaran oranye membawa pesan Packet Too Big kembali ke laptop. Pilih Terhalang untuk melihat apa yang terjadi jika firewall menahan pesan itu." >}}

Perhatikan arah pesannya. Yang sedang kamu lakukan adalah **mengunggah** foto, tetapi informasi yang membuat unggahan bisa lanjut justru berjalan **kembali ke laptop**. Router yang mengirim kabar itu. Server belum pernah menerima paket yang kebesaran tadi.

## Kok menunggu lama sekali?

Coba pilih **Terhalang** di simulasi. Misalnya ada firewall yang menyaring semua pesan ICMPv6. Laptop bisa tahu ada data yang belum diakui penerima, tetapi dari hilangnya tanda terima saja laptop tak tahu bahwa batas di tengah jalan adalah 1.400 byte.

Kalau laptop terus mencoba dengan ukuran yang sama, setiap percobaan berakhir di router yang sama. Gejala koneksi berhasil dibuka lalu transfer macet ini dibahas dalam [RFC 8201 tentang Path MTU Discovery](https://www.rfc-editor.org/rfc/rfc8201.html#section-1). Sebagian sistem bisa pulih dengan mencoba ukuran paket lain meski pesan dari router tak sampai.

Jadi, kalau kamu mengecilkan pasfoto dari 200 KB menjadi 100 KB, apakah masalahnya pasti selesai? Kedua berkas masih cukup besar untuk mengisi banyak paket 1.500 byte. Jumlah paket bisa berkurang, tetapi satu paket penuh tetap kelebihan 100 byte di jalur tadi.

Unggahan macet saja belum cukup untuk memastikan penyebabnya. [Antrean saat banyak perangkat mengunggah bersamaan]({{< relref "/artikel/wifi-penuh-internet-lemot.md" >}}) juga bisa membuatmu menunggu. Petunjuk khas dalam contoh ini adalah paket kecil berulang kali lolos, sementara paket di atas ukuran tertentu selalu gagal pada jalur yang sama.

Mau melihat cara kerja jaringan lewat animasi? Jelajahi [daftar video Amatiran](https://www.youtube.com/@amatiran_net/videos).
