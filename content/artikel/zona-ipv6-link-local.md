---
title: "Kenapa ada tanda persen di ujung alamat IPv6?"
description: "Apa arti %12 pada fe80::1%12 di Windows? Coba ganti antarmuka laptop dan lihat kenapa alamat yang sama bisa menunjuk ke dua perangkat berbeda."
summary: "Di Wi-Fi ada router beralamat fe80::1. Di ujung kabel ada kamera dengan alamat yang sama. Bagaimana laptop membedakan keduanya?"
categories: ["Edu"]
tags: ["IPv6", "Link-local", "Windows"]
date: 2026-12-22
topics: ["jaringan"]
draft: false
coverArt: routerpic
---

Coba buka terminal di Windows dan ketik `ipconfig`. Di bagian Wi-Fi, kamu mungkin melihat alamat seperti `fe80::7a%12`. Kalau [tanda `::` mewakili deretan nol]({{< relref "/artikel/cara-membaca-ipv6.md" >}}), berapa nilai `%12`?

Kamu bisa berhenti menghitung begitu sampai di tanda persen. Alamat IPv6-nya lengkap di `fe80::7a`. **Angka 12 memberi tahu Windows sambungan mana yang dimaksud.** Di laptop contoh kita, nomor 12 milik Wi-Fi.

## Satu laptop, dua tetangga bernama sama

Bayangkan kamu sedang memasang kamera. Laptopmu tetap tersambung ke Wi-Fi rumah. Sementara itu, kabel Ethernet dari laptop kamu colokkan langsung ke kamera. Kedua jaringan ini terpisah.

Kebetulan router Wi-Fi punya alamat `fe80::1`. Di petunjuk pemasangan kamera, alamatnya juga `fe80::1`. Kok bisa sama?

Keduanya memakai alamat *link-local*. Jangkauan alamat ini hanya satu *link*, yaitu tempat perangkat bisa saling berkirim paket tanpa perlu diteruskan oleh router. [Aturan IPv6](https://www.rfc-editor.org/rfc/rfc4291.html#section-2.5.6) melarang router meneruskan paket dengan sumber atau tujuan *link-local* ke link lain.

Jadi, alamat itu cukup unik di link masing-masing. Dari kursi kamu, ada dua kemungkinan tujuan. Coba ubah angka setelah tanda persen sambil memperhatikan perangkat di ujung sambungan.

{{< simulasi "zona" "Pilih sambungan menuju fe80::1" "Di laptop ini, fe80::1%12 menunjuk ke router lewat Wi-Fi. Alamat fe80::1%7 menunjuk ke kamera lewat Ethernet. Keduanya berada di link terpisah." >}}

Perhatikan bedanya dengan hasil `ipconfig` tadi. Di Wi-Fi, laptop punya alamat `fe80::7a`, sedangkan router punya `fe80::1`. Saat ditulis dari laptop, keduanya bisa berakhiran `%12` karena berada di link yang sama.

## Kalau pindah laptop, ikut salin angka persennya?

Misalnya temanmu membawa laptop lain lalu menyambungkannya ke Wi-Fi rumah yang sama. Kamu mengirim catatan `fe80::1%12` supaya dia bisa mengecek router. Sebelum dicoba, ajak dia membuka terminal Windows dan menjalankan perintah ini.

`netsh interface ipv6 show interface`

Cari nama sambungan di kolom `Name`, lalu baca nomor di kolom `Idx` pada baris yang sama. Misalnya, hasil di dua laptop tadi seperti ini.

| Laptop | Idx untuk Wi-Fi | Tujuan router dari laptop itu |
| --- | --- | --- |
| Punyamu | 12 | `fe80::1%12` |
| Punya teman | 4 | `fe80::1%4` |

Temanmu bisa mencoba `ping -6 fe80::1%4` jika memang itu alamat router dan indeks Wi-Fi di laptopnya. Kalau tak ada balasan, cek dulu keduanya. Router juga bisa diatur untuk tidak menjawab ping.

Angka setelah persen disebut [pengenal zona](https://www.rfc-editor.org/rfc/rfc4007.html#section-11). Untuk alamat *link-local*, [Windows memakai indeks antarmuka](https://learn.microsoft.com/en-us/windows/win32/winsock/link-local-and-site-local-addresses-2). Angka itu dipakai di laptop pengirim untuk memilih sambungan. Yang sampai di router tetap paket dengan alamat tujuan `fe80::1`. Router tak perlu tahu Wi-Fi kamu kebagian nomor berapa.

Kalau kabel kamera tadi dicabut lalu kamu pergi ke kantor, mengganti angka setelah persen tak akan membuat kamera di rumah bisa dijangkau. Lantas, [kenapa CCTV tetap bisa ditonton dari luar rumah?]({{< relref "/artikel/jalur-keluar-cloud-relay.md" >}})

Lebih suka mengikuti penjelasan lewat animasi? [Lihat daftar video Amatiran di YouTube](https://www.youtube.com/@amatiran_net/videos).
