---
title: "Belum punya alamat IPv6, kok laptop bisa tanya siapa yang memakainya?"
ogTitle: "Cara laptop mengecek alamat IPv6 kembar"
description: "Kenapa sumber paket IPv6 tertulis :: dan jawabannya dikirim ke ff02::1? Coba dua skenario Duplicate Address Detection di satu LAN."
summary: "Laptop mau memakai alamat yang berakhiran ::42. Printer ikut mendengar pertanyaannya. Kapan printer perlu menjawab?"
categories: ["Edu"]
tags: ["IPv6", "DAD", "NDP", "ICMPv6"]
date: 2026-12-31
topics: ["jaringan"]
draft: false
coverArt: routerpic
---

Printer di ruang kerja rusak. Sambil menunggu penggantinya datang, kamu memasang alamat IPv6 printer itu di laptop untuk mencoba layanan cetak. Ternyata seseorang sudah menyalakan lagi printer lama di ujung ruangan.

Kabel laptop tersambung. Alamat yang kamu ketik juga benar. Justru karena **alamatnya persis sama**, laptop menolak memakainya.

Bagaimana laptop bisa bertanya “alamat ini sudah ada yang pakai?” kalau alamat untuk menerima jawabannya saja belum siap?

## Alamatnya ditulis di bagian mana?

Anggap laptop dan printer tersambung ke satu switch di LAN yang sama. Kamu mengetik `2001:db8:7::42`. Selama pemeriksaan, status alamat itu masih *tentative*, alias calon. Kita ikuti pemeriksaan biasa yang disebut *Duplicate Address Detection* atau DAD.

Laptop mengirim pesan ICMPv6 bernama *Neighbor Solicitation* (NS). Kalau kamu membuka rekaman paketnya, ada tiga kolom yang menarik.

| Kolom | Isi | Artinya |
| --- | --- | --- |
| Sumber IPv6 | `::` | Pengirim belum menyatakan memakai alamat tertentu |
| Tujuan IPv6 | `ff02::1:ff00:42` | Grup yang diminta mendengarkan |
| Target di dalam NS | `2001:db8:7::42` | Alamat lengkap yang sedang diperiksa |

Jadi, calon alamatnya ada di **isi pertanyaan**. Di kolom sumber, [dua tanda titik dua]({{< relref "/artikel/cara-membaca-ipv6.md" >}}) yang berdiri sendiri berarti seluruh 128 bit bernilai nol. Laptop tetap bisa mengirim bingkai Ethernet lewat kartu jaringannya.

## Kok printer dengan alamat berbeda ikut mendengar?

Coba ubah alamat printer menjadi `2001:db8:7::100:42`. Ada tambahan `100` di sana. Anehnya, printer ini masih ikut grup yang sama.

Untuk membentuk alamat grup *solicited-node*, ambil **24 bit terakhir** dari alamat yang diperiksa. Satu digit heksadesimal mewakili empat bit. Jadi kita cukup menghitung enam digit dari kanan, melewati tanda titik dua.

{{< simulasi "grupdad" "Ambil enam digit paling kanan" "Dua akhiran 0000:0042 dan 0100:0042 sama-sama menyumbang 00:0042. Keduanya masuk grup ff02::1:ff00:42. Ubah digit terakhir dan grupnya ikut berubah." >}}

Grup itu membantu menyaring siapa yang perlu mendengar. Setelah menerima pertanyaan, printer masih harus mencocokkan **seluruh alamat target** dengan alamat miliknya. Kalau printer memakai `2001:db8:7::100:42`, ia diam.

## Kalau sama persis, jawabannya dikirim ke mana?

Kembalikan alamat printer ke `2001:db8:7::42`. Kini targetnya cocok. Printer mengirim *Neighbor Advertisement* (NA) yang menyebut alamat itu. Tapi mengirim balik ke `::` jelas buntu. Alamat tersebut tidak boleh menjadi tujuan paket IPv6.

Printer mengirim pengumuman ke `ff02::1`, grup semua perangkat IPv6 di link itu. Laptop ikut mendengar dan membatalkan pemakaian alamat tadi. Perhatikan bedanya dengan grup kecil yang dipakai saat bertanya.

{{< simulasi "dad" "Ikuti pertanyaan laptop dan pengumuman printer" "Jika target cocok, printer mengumumkan alamatnya ke ff02::1 dan laptop membatalkan calon alamat. Jika hanya grupnya yang sama, printer diam. Dalam contoh satu kali pemeriksaan ini, laptop memakai alamat setelah waktu tunggu habis tanpa tanda duplikat." >}}

Pilih **Hanya grup sama**, lalu tekan **Lanjut** sampai akhir. Tak ada paket berisi izin dari router. Laptop menyelesaikan pemeriksaan karena waktu tunggunya habis tanpa mendeteksi benturan. Waktu di simulasi disederhanakan.

## Berarti kalau sepi pasti aman?

Ingat printer yang rusak tadi? Kalau kabelnya masih dicabut saat laptop memeriksa alamat, printer tak mungkin menjawab. Keberhasilan DAD hanya memberi tahu kita apa yang terdeteksi di link itu saat pemeriksaan berlangsung. Alamat tersebut tidak otomatis dipesan untuk laptop selamanya.

Kalau kamu menemukan konflik seperti ini, cek perangkat yang masih memakai alamat lama sebelum mengulang pengaturan. Mengganti alamat laptop dari `::42` menjadi `::0042` juga percuma. Keduanya cuma beda cara menulis angka yang sama.

Untuk menelusuri paketnya, lihat [cara membentuk grup di RFC 4291 bagian 2.7.1](https://www.rfc-editor.org/rfc/rfc4291.html#section-2.7.1), [proses DAD di RFC 4862 bagian 5.4](https://www.rfc-editor.org/rfc/rfc4862.html#section-5.4), dan [aturan tujuan balasan di RFC 4861 bagian 7.2.4](https://www.rfc-editor.org/rfc/rfc4861.html#section-7.2.4).

Penasaran kenapa satu perangkat justru bisa punya beberapa alamat sekaligus? Lanjutkan ke [masa berlaku alamat IPv6 sementara]({{< relref "/artikel/ipv6-sementara.md" >}}) atau jelajahi [video edukasi Amatiran](https://www.youtube.com/@amatiran_net/videos).
