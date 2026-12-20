---
title: "Kenapa harga di website sudah berubah, tapi fotonya masih yang lama?"
description: "Telusuri cara browser menyimpan foto, kapan salinannya diperiksa lagi, dan apa arti 304 Not Modified di tab Network."
summary: "Telusuri cara browser menyimpan foto, kapan salinannya diperiksa lagi, dan apa arti 304 Not Modified di tab Network."
categories: ["Edu"]
tags: ["HTTP","Cache"]
date: 2026-12-18
publishDate: 2026-12-20
topics: ["url-browser"]
aliases: ["/artikel/cara-kerja-url-browser/cache-browser/"]
draft: false
coverArt: webpic
---

Kedai langgananmu mengganti kemasan kopi dari gelas plastik ke botol kaca. Kamu membuka menu di laptop. Harganya sudah naik jadi Rp22.000, tapi fotonya masih gelas plastik. Di ponsel temanmu, alamat menu yang sama sudah menampilkan botol kaca.

Coba ingat kapan terakhir kali kamu membuka menu itu. Kalau kamu sempat melihatnya sebelum foto diganti, laptopmu mungkin masih menyimpan salinan yang boleh dipakai.

## Berapa lama foto boleh dipakai lagi?

Daftar harga ada di dokumen HTML. Foto diambil lewat [permintaan HTTP terpisah]({{< relref "/artikel/http3-quic.md" >}}) ke `/foto/kopi.jpg`. Saat mengirim foto gelas plastik pukul 09.00, server menyertakan dua baris informasi berikut.

```http
Cache-Control: max-age=3600
ETag: "gelas-v1"
```

Angka `3600` berarti 3.600 detik atau satu jam. Kalau respons tadi masih baru saat diterima, browser boleh memakai salinan di tempat penyimpanan sementara (*cache*) sampai pukul 10.00 tanpa bertanya lagi ke server.

Pukul 09.15, pemilik kedai mengganti isi berkas di alamat yang sama. Saat kamu kembali lewat tautan menu pukul 09.30, browser bisa mengambil HTML terbaru sambil memakai foto lama. Temanmu yang baru pertama kali membuka menu langsung mengunduh foto botol.

{{< ilustrasi "cache-browser" "Satu alamat foto di laptopmu" "Selama satu jam pertama, browser boleh memakai foto tanpa memeriksa ulang. Mengganti berkas di server tidak langsung memperbarui salinan di laptop." >}}

## Apa yang terjadi pukul 10.00?

Browser tidak memasang alarm untuk mengunduh foto. Saat foto itu dibutuhkan lagi, misalnya pukul 10.05, browser bisa mengirim penanda versi yang disimpan tadi.

```http
If-None-Match: "gelas-v1"
```

Kalau fotonya masih sama, server bisa menjawab `304 Not Modified`. Browser tinggal memakai salinannya. Dalam cerita kedai tadi, foto sudah berganti dan penandanya ikut berubah. Server menjawab `200 OK` sambil mengirim foto botol beserta penanda baru.

## Kenapa menekan tombol muat ulang kadang berhasil?

Saat kamu mengikuti tautan ke menu, browser bisa langsung memakai foto yang masih berlaku. Saat kamu menekan tombol muat ulang, browser bisa meminta pemeriksaan ulang lebih awal. Kalau kamu melihat kode `304` pukul 09.10, itu masuk akal. Server sudah ditanya dan saat itu fotonya memang belum diganti.

Pemilik kedai bisa meminta pemeriksaan seperti ini setiap kali halaman menu hendak dipakai lagi. Bandingkan tiga aturan dalam [standar cache HTTP](https://www.rfc-editor.org/rfc/rfc9111.html#section-5.2.2).

| Aturan dari server | Apa yang boleh dilakukan browser? |
| --- | --- |
| `max-age=3600` | Memakai salinan yang usianya masih di bawah satu jam tanpa memeriksa ulang. |
| `no-cache` | Menyimpan salinan, tetapi harus memeriksanya sebelum dipakai lagi. |
| `no-store` | Tidak menyimpan respons ini di cache HTTP. |

Untuk menu yang harganya sering berganti, `no-cache` memungkinkan browser mengecek harga setiap kali meminta menu. Kalau harga dan isi halaman lainnya masih sama, server cukup mengirim `304` selama browser menyertakan penanda yang cocok.

{{< simulasi "cache" "Foto mana yang dilihat pelanggan?" "Setiap percobaan dimulai dengan foto gelas yang disimpan pukul 09.00. Coba buka lagi sebelum dan sesudah pukul 10.00, lalu bandingkan hasilnya jika pemilik kedai tidak mengganti foto." >}}

## Coba periksa satu foto

Buka alat pengembang browser, pilih **Network**, lalu buka menu kedai dari halaman lain. Saring permintaan gambar lewat **Img** dan cari nama fotonya. Di Chrome, tulisan *memory cache* atau *disk cache* pada kolom **Size** menunjukkan dari mana browser mengambil gambar.

Centang **Disable cache** selama alat pengembang terbuka, lalu muat ulang halaman. Kalau foto botol baru muncul sekarang, salinan lokal tadi patut dicurigai. Lepaskan centangnya setelah selesai.

Kalau gelas plastik tetap muncul, pilih permintaan foto dan buka **Preview**. Periksa juga **Request URL** di bagian **Headers**. Mungkin HTML masih menunjuk ke foto gelas. Bisa juga jaringan distribusi konten (CDN) di antara browser dan server kedai masih menyimpan versi lama. Menonaktifkan cache di laptop tidak menghapus salinan di CDN.

Pemilik kedai juga bisa memberi foto baru alamat sendiri, misalnya `/foto/kopi-botol-v2.jpg`. Begitu HTML terbaru menunjuk ke sana, browser akan mencari foto di alamat baru. Cara ini dibahas dalam [panduan cache HTTP dari MDN](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching).
