---
title: "Kenapa satu garis miring di akhir URL bisa bikin foto hilang?"
ogTitle: "Kok foto hilang gara-gara satu garis miring?"
description: "Halaman album terbuka, tapi fotonya 404. Coba ubah garis miring di akhir URL dan lihat ke mana browser mencari laut.jpg."
summary: "Dua halaman berisi kode gambar yang sama persis. Kenapa browser mencari fotonya di dua tempat berbeda?"
categories: ["Edu"]
tags: ["URL", "HTML", "Browser", "HTTP"]
date: 2027-01-02
topics: ["url-browser"]
draft: false
coverArt: linkpic
---

Kamu mengirim tautan album liburan ke grup keluarga. Ibu bisa melihat foto laut. Di HP kakak, yang muncul cuma tulisan “Pantai pagi hari”. Padahal judul album dan cerita di bawah fotonya terbaca lengkap.

Setelah kalian saling kirim tangkapan layar, baru kelihatan ada yang beda di ujung alamat.

- Ibu membuka `https://foto.example/album/bali/`
- Kakak membuka `https://foto.example/album/bali`

Anggap situs foto ini melayani kedua alamat itu tanpa mengalihkan pengunjung. Isi HTML yang dikirim juga sama persis, termasuk baris ini.

```html
<img src="laut.jpg" alt="Pantai pagi hari">
```

Kalau nama fotonya sama, kok yang satu bisa hilang?

## Sampai mana alamat lama dipakai?

Coba baca lagi isi `src`. Di situ cuma tertulis `laut.jpg`. Dari mana browser tahu nama situs dan letak albumnya?

Tulisan pendek tadi disebut *referensi relatif*. Browser perlu alamat dasar untuk melengkapinya. Di contoh kita, alamat dasarnya adalah alamat halaman yang sedang dibuka. Untuk nama sederhana seperti `laut.jpg`, **ambil bagian jalur sampai garis miring terakhir, lalu tambahkan nama foto**.

{{< ilustrasi "jalur-album" "Di mana nama foto mulai ditulis?" "Pada /album/bali/, bagian bali/ ikut dipakai. Pada /album/bali, nama foto menggantikan bali sehingga hasilnya /album/laut.jpg." >}}

Di HP ibu, garis miring terakhir ada sesudah `bali`. Di HP kakak, garis miring terakhir ada sesudah `album`. Browser bisa menghitung kedua alamat itu tanpa perlu bertanya apakah di server ada folder bernama `bali`.

Itu juga sebabnya menebak dari ekstensi bisa menipu. Coba ganti ujung alamat kakak dari `bali` menjadi `bali.html`. Letak garis miring terakhir tetap sama. Browser tetap mencari foto di `/album/laut.jpg`.

## Yang mendapat 404 itu halaman atau fotonya?

Misalkan pengelola hanya menyediakan foto di `/album/bali/laut.jpg`. Permintaan ke alamat foto lain dijawab dengan `404 Not Found`. Sekarang coba pilih alamat halaman milik ibu di bawah ini. Biarkan isi `src` tetap `laut.jpg`.

{{< simulasi "relatif" "Coba cari foto laut" "Di situs contoh, halaman album selalu berhasil dibuka. Untuk src bernilai laut.jpg, hanya halaman /album/bali/ yang mengarah ke foto yang tersedia di /album/bali/laut.jpg dan mendapat 200 OK." >}}

Kembalikan pilihan ke alamat kakak. Ternyata satu tab bisa mendapat dua jawaban berbeda. Permintaan halaman mendapat `200 OK`, sedangkan permintaan gambarnya mendapat `404 Not Found`. Tulisan yang dibaca kakak berasal dari atribut `alt` di HTML tadi.

[Nama situs yang dicari lewat DNS]({{< relref "/artikel/url-dns.md" >}}) tetap `foto.example`. Kalau kamu mengelola situsnya, petunjuk yang paling berguna ada di bagian alamat **setelah** nama situs.

## Bagaimana kalau garis miringnya di depan?

Di [simulasi foto](#ilustrasi-relatif), pilih `/laut.jpg`. Sekarang bolak-balik antara alamat ibu dan kakak. Hasilnya tetap `https://foto.example/laut.jpg`. Garis miring di awal menyuruh browser mulai dari akar situs. Seluruh jalur album tadi dilewati.

Lalu coba `../laut.jpg`. Dua titik itu berarti naik satu tingkat dari direktori yang tadi dipakai. Dari alamat ibu kita naik dari `/album/bali/` ke `/album/`. Dari alamat kakak kita malah naik dari `/album/` ke `/`.

Kalau kedua halaman harus menampilkan foto yang sama, pengelola bisa menulis jalurnya lengkap dari akar situs.

```html
<img src="/album/bali/laut.jpg" alt="Pantai pagi hari">
```

Ada konsekuensinya. Kalau seluruh album disalin ke `/album/lombok/` tanpa mengubah baris itu, yang tampil masih laut di Bali. Untuk kumpulan album yang masing-masing punya `laut.jpg` sendiri, nama pendek justru praktis asalkan alamat halaman konsisten diakhiri `/`.

## Cara mengecek foto yang hilang

Di Chrome desktop, buka DevTools, pilih **Network**, pilih **Img**, lalu muat ulang halaman yang bermasalah. Klik nama gambar dan lihat **Request URL** di bagian **Headers**. Bandingkan jalurnya dengan lokasi foto yang semestinya. Dua baris bernama `laut.jpg` bisa punya alamat lengkap yang berbeda.

Kalau hasil hitunganmu meleset, periksa alamat setelah halaman selesai dimuat. Bisa saja server sudah mengalihkan `/album/bali` ke `/album/bali/`. Halaman juga bisa menentukan alamat dasar sendiri lewat [elemen HTML base](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/base). Di Console, ketik `document.baseURI` untuk melihat alamat dasar yang dipakai browser.

Untuk mencoba [aturan URL relatif](https://developer.mozilla.org/en-US/docs/Web/API/URL_API/Resolving_relative_references) tanpa mengunjungi situs rekaan tadi, ketik baris ini di Console.

```js
new URL("laut.jpg", "https://foto.example/album/bali").href
```

Tambahkan satu garis miring setelah `bali`, lalu jalankan lagi. Kamu bisa melihat alamat fotonya berubah bahkan sebelum ada satu byte gambar yang diunduh.

Penasaran kenapa [tanda pagar di URL bisa membawa kita ke tengah halaman]({{< relref "/artikel/fragmen-url.md" >}})? Untuk mengikuti cara kerja browser lebih jauh, mampir ke [daftar video Amatiran](https://www.youtube.com/@amatiran_net/videos).
