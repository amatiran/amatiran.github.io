---
title: "Kok tautan bisa langsung membuka bagian tengah halaman?"
ogTitle: "Apa fungsi tanda # di URL?"
description: "Coba lompat antarilustrasi sambil mengintip tab Network. Kenapa server menerima bagian setelah tanda tanya, sedangkan bagian setelah tanda pagar tinggal di browser?"
summary: "Dua teman membuka menu yang sama. Satu langsung melihat kopi, satunya lagi melihat teh. Siapa yang memilih posisi halaman?"
categories: ["Edu"]
tags: ["URL", "HTTP", "HTML", "Browser"]
date: 2027-01-01
topics: ["url-browser"]
draft: false
coverArt: linkpic
---

Kamu mau menunjukkan harga es kopi ke teman. Kalau cuma mengirim tautan menu kedai, kamu masih perlu menambahkan pesan, “Gulir ke bawah, habis daftar teh.”

Di beberapa situs, kamu bisa langsung mengirim tautan seperti ini.

`https://kedai.example/menu?cabang=solo#kopi`

Begitu dibuka, daftar kopi sudah di depan mata. Apa server kedai mengirim potongan menu mulai dari kopi saja?

## Mana yang sampai ke kedai?

Anggap kedai punya dua cabang dengan harga berbeda. Di tiap cabang, daftar teh dan kopi ditulis dalam satu halaman HTML. Saat membuka tautan tadi di tab baru, browser perlu mengambil menu cabang Solo.

{{< ilustrasi "fragmen-url" "Satu alamat, dua petunjuk" "Untuk kedai.example, target permintaan memuat /menu?cabang=solo. Browser menyimpan petunjuk #kopi untuk mencari bagian di dalam halaman." >}}

Kalau kamu pernah membaca [bagian URL yang dicari lewat DNS]({{< relref "/artikel/url-dns.md" >}}), nama yang dicari di sini adalah `kedai.example`. Setelah tersambung, browser bisa meminta menu. Dalam HTTP/1.1, baris pertama permintaannya seperti ini.

```http
GET /menu?cabang=solo HTTP/1.1
```

Bagian `cabang=solo` setelah tanda tanya disebut *query*. Aplikasi kedai memakainya untuk memilih daftar harga. Bagian `kopi` setelah tanda pagar disebut *fragmen*. **Browser memisahkan fragmen sebelum mengirim permintaan HTTP.** Kalau temanmu membuka alamat yang berakhir dengan `#teh`, baris permintaannya tetap sama.

## Siapa yang tahu letak kopi?

Pengelola kedai memberi judul tiap bagian sebuah penanda unik. Misalnya, judul daftar kopi ditulis sebagai `<h2 id="kopi">Kopi</h2>`. Browser mencocokkan `kopi` di alamat dengan nilai atribut `id` itu, lalu menggulir halaman agar judulnya terlihat.

{{< ilustrasi "tujuan-fragmen" "Dua tujuan di satu menu Solo" "Tautan #teh menunjuk judul Teh. Tautan #kopi menunjuk judul Kopi. Keduanya ada di dokumen yang sama, lengkap dengan daftar harganya." >}}

Coba bayangkan kedai menambah sepuluh jenis teh. Letak kopi bergeser jauh ke bawah, tapi tautan tadi masih berfungsi. Yang dicatat di alamat adalah nama penanda. Berapa kali kamu perlu mengusap layar untuk sampai ke sana bisa berbeda di tiap HP.

Sebaliknya, kalau pengelola mengganti `id="kopi"` menjadi `id="espresso"` dan menghapus penanda lama, tulisan “Kopi” mungkin masih terlihat persis sama. Tautan lama tetap membuka menu Solo, tetapi browser kehilangan tujuan lompatnya. Server bisa saja menjawab `200 OK` karena halaman menu memang ada.

## Coba di halaman ini

Kita bisa menguji hal yang sama tanpa membuka situs kedai rekaan tadi. Dua gambar di artikel ini juga punya penanda.

1. Di Chrome desktop, buka DevTools, pilih **Network**, lalu pilih filter **Doc** untuk melihat permintaan dokumen.
2. Muat ulang artikel sekali. Pastikan ada baris untuk artikel ini, lalu bersihkan daftar dengan tombol **Clear**.
3. Klik [lompat ke gambar alamat](#ilustrasi-fragmen-url). Lihat ujung alamat di browser, lalu periksa lagi daftar permintaan.
4. Tekan tombol **Kembali** di browser. Sekarang coba [lompat ke gambar menu](#ilustrasi-tujuan-fragmen).

Alamat berubah dan layar bergeser. Daftar permintaan dokumen tetap kosong. Browser sudah menampilkan dokumen yang memuat kedua gambar. Untuk pindah di dalamnya, browser bahkan tidak perlu [memeriksa salinan halaman ke server]({{< relref "/artikel/cache-browser.md" >}}).

Kalau kamu menyalin tautan gambar itu dan membukanya di tab baru, tab tersebut perlu memuat artikelnya dulu. Itulah kenapa teman yang menerima tautan tetap bisa membaca paragraf sebelum gambar dengan menggulir ke atas.

## Kenapa ada situs yang malah mengganti seluruh tampilan?

Coba perhatikan alamat seperti `/#/pesanan`. Kode JavaScript di halaman bisa membaca `location.hash`, mendapatkan `#/pesanan`, lalu meminta data pesanan dan mengganti isi layar. Di tab Network, permintaan data itu bisa muncul di filter **Fetch/XHR** meski daftar **Doc** tetap kosong.

Jadi, kalau ingin membagikan bagian tertentu dari sebuah tulisan, cari tautan pada judul atau daftar isinya. Salin alamatnya, lalu coba buka di tab baru. Menambahkan `#` diikuti sembarang kata yang kebetulan ada di paragraf belum tentu membawa temanmu ke sana.

Aturan pemisahan fragmen dijelaskan di [RFC 9110 bagian 7.1](https://www.rfc-editor.org/rfc/rfc9110.html#section-7.1). MDN juga memberi contoh [tujuan fragmen dalam HTML](https://developer.mozilla.org/en-US/docs/Web/URI/Reference/Fragment) dan [cara JavaScript membaca location.hash](https://developer.mozilla.org/en-US/docs/Web/API/Location/hash).

Mau mengikuti perjalanan alamat web dari kolom browser sampai halaman tampil? Jelajahi [daftar video Amatiran](https://www.youtube.com/@amatiran_net/videos).
