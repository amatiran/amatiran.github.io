// SVG coordinates use a shared 460-unit canvas. Only fixed lesson data enters SVG markup.
(() => {
  const ink = "var(--ink)",
    paper = "var(--paper)",
    line = "var(--line)";
  const blue = "var(--diagram-b)",
    orange = "var(--diagram-c)";
  const pale = "var(--diagram-soft-b)",
    warm = "var(--diagram-soft-c)";
  const text = (x, y, s, color = ink, size = 20, anchor = "middle") =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="700" fill="${color}">${s}</text>`;
  const box = (x, y, w, h, fill = paper, stroke = line, r = 10) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
  const link = ([x, y], [u, v], color = line, width = 3) =>
    `<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${color}" stroke-width="${width}"/>`;
  const svg = (height, body) =>
    `<svg viewBox="0 0 460 ${height}" aria-hidden="true">${body}</svg>`;

  // Each step names the sending and receiving nodes, then the message, its meaning and optionally its flow ID(s).
  const lessons = {
    dns: [
      [
        [70, 105, "Laptop"],
        [224, 105, "Resolver"],
        [390, 30, "Akar"],
        [390, 105, ".net"],
        [390, 180, "Otoritatif"],
      ],
      [
        [0, 1, "example.net", "Laptop meminta alamat IPv4 example.net."],
        [1, 2, "Cari .net", "Resolver belum menyimpan jawabannya."],
        [
          2,
          1,
          "Rujukan ke .net",
          "Server akar memberi petunjuk ke pengelola .net.",
        ],
        [1, 3, "Cari example.net", "Resolver menanyakan domain example.net."],
        [
          3,
          1,
          "Rujukan ke DNS kedai",
          "Pengelola .net menunjuk server yang berwenang.",
        ],
        [
          1,
          4,
          "Minta catatan A",
          "Resolver meminta alamat IPv4 ke server tersebut.",
        ],
        [
          4,
          1,
          "203.0.113.8",
          "Resolver menyimpan alamat sesuai masa berlakunya.",
        ],
        [
          1,
          0,
          "203.0.113.8",
          "Laptop menerima alamat dan bisa menghubungi server web.",
        ],
      ],
    ],
    nat: [
      [
        [75, 44, "HP · .20"],
        [75, 156, "Laptop · .21"],
        [230, 100, "Router"],
        [385, 100, "Kedai"],
      ],
      [
        [
          0,
          2,
          "192.168.1.20:51000",
          "HP mengirim permintaan dari port 51000.",
          0,
        ],
        [
          1,
          2,
          "192.168.1.21:51000",
          "Laptop juga memakai port 51000. IP lokalnya berbeda.",
          1,
        ],
        [
          2,
          3,
          "203.0.113.8:40001",
          "Router mencatat port 40001 untuk koneksi HP.",
          0,
        ],
        [
          2,
          3,
          "203.0.113.8:40002",
          "Koneksi laptop mendapat port publik 40002.",
          1,
        ],
        [
          3,
          2,
          "Balasan ke port 40002",
          "Balasan laptop tiba lebih dulu. Router mencari port tujuan.",
          1,
        ],
        [2, 1, "192.168.1.21:51000", "Entri 40002 mengarah ke laptop.", 1],
        [
          3,
          2,
          "Balasan ke port 40001",
          "Balasan kedua menuju IP publik yang sama.",
          0,
        ],
        [2, 0, "192.168.1.20:51000", "Entri 40001 mengarah ke HP.", 0],
      ],
      ["HP · 40001", "Laptop · 40002"],
    ],
    cgnat: [
      [
        [75, 44, "Rumah A"],
        [75, 156, "Rumah B"],
        [230, 100, "CGNAT"],
        [385, 100, "Kedai"],
      ],
      [
        [
          0,
          2,
          "100.64.8.12:51000",
          "Alamat WAN rumah A berada di jaringan operator.",
          0,
        ],
        [1, 2, "100.64.8.13:51000", "Rumah B memakai alamat WAN lain.", 1],
        [
          2,
          3,
          "203.0.113.8:40001",
          "Server melihat IP publik operator untuk rumah A.",
          0,
        ],
        [
          2,
          3,
          "203.0.113.8:40002",
          "IP publik rumah B sama, tetapi portnya berbeda.",
          1,
        ],
        [
          3,
          2,
          "Tujuan 203.0.113.8:40001",
          "Operator mencocokkan balasan dengan catatan koneksi.",
          0,
        ],
        [2, 0, "100.64.8.12:51000", "Port 40001 mengarah ke rumah A.", 0],
        [
          3,
          2,
          "Tujuan 203.0.113.8:40002",
          "Kini balasan untuk port 40002 tiba.",
          1,
        ],
        [2, 1, "100.64.8.13:51000", "Balasan diteruskan ke rumah B.", 1],
      ],
      ["Rumah A · 40001", "Rumah B · 40002"],
    ],
    tls: [
      [
        [82, 98, "Browser"],
        [378, 98, "Server"],
      ],
      [
        [0, 1, "TCP · SYN", "Browser meminta sambungan TCP."],
        [
          1,
          0,
          "TCP · SYN-ACK",
          "Server mengakui permintaan dan mengirim nomor urutnya.",
        ],
        [
          0,
          1,
          "TCP · ACK",
          "Sambungan TCP siap. Identitas situs masih perlu diperiksa.",
        ],
        [
          0,
          1,
          "TLS · ClientHello",
          "Browser menawarkan parameter TLS dan bagian pertukaran kunci.",
        ],
        [
          1,
          0,
          "TLS · ServerHello",
          "Server memilih parameter. Keduanya menghitung kunci untuk melindungi sisa negosiasi.",
        ],
        [
          1,
          0,
          "Sertifikat, bukti dan Finished",
          "Browser memeriksa sertifikat, nama situs, tanda tangan server, dan integritas negosiasi.",
        ],
        [0, 1, "TLS · Finished", "Browser mengonfirmasi hasil negosiasi."],
        [
          0,
          1,
          "HTTPS · GET /menu",
          "Permintaan halaman dikirim dalam saluran terenkripsi.",
        ],
      ],
    ],
    dhcp: [
      [
        [82, 98, "HP baru"],
        [378, 98, "DHCP"],
      ],
      [
        [
          0,
          1,
          "Discover",
          "HP menyiarkan permintaan untuk mencari server DHCP.",
        ],
        [
          1,
          0,
          "Offer · 192.168.1.20",
          "Router menawarkan alamat yang tersedia.",
        ],
        [
          0,
          1,
          "Request · 192.168.1.20",
          "HP menyiarkan pilihan server dan alamat yang diminta.",
        ],
        [
          1,
          0,
          "ACK · 192.168.1.20",
          "Server mengonfirmasi masa pinjam. HP juga bisa menerima alamat gateway dan DNS.",
        ],
      ],
    ],
    stun: [
      [
        [75, 165, "Kamera"],
        [385, 165, "HP"],
        [75, 35, "STUN"],
        [385, 35, "Penghubung"],
      ],
      [
        [
          0,
          2,
          "Dari port lokal 5000",
          "Kamera mengirim permintaan melalui NAT rumah.",
          0,
        ],
        [
          2,
          0,
          "Terlihat di port 41000",
          "STUN memberi tahu kamera alamat dan port yang terlihat dari luar.",
          0,
        ],
        [
          0,
          3,
          "Kandidat kamera",
          "Kamera mengirim pilihan alamatnya ke layanan penghubung.",
          0,
        ],
        [1, 3, "Kandidat HP", "HP juga mengirim pilihan alamatnya.", 1],
        [3, 1, "Alamat kamera", "HP mendapat alamat yang perlu diuji.", 0],
        [3, 0, "Alamat HP", "Kamera mendapat alamat HP.", 1],
        [
          0,
          1,
          "Uji UDP melalui dua NAT",
          "Kedua sisi mencoba mengirim paket keluar. Pemetaan sementara terbentuk.",
          [0, 1],
        ],
        [
          0,
          1,
          "Video langsung",
          "Uji berhasil. Data video mengalir tanpa melewati server STUN.",
          0,
        ],
      ],
      ["Kamera", "HP"],
    ],
  };

  // A flow keeps its symbol through address translation and on the return trip.
  const flows = [
    {
      color: "var(--brand)",
      tint: "var(--surface)",
      shape: '<circle r="11"/>',
    },
    {
      color: blue,
      tint: pale,
      shape: '<rect x="-10" y="-10" width="20" height="20" rx="2"/>',
    },
    { color: orange, tint: warm, shape: '<path d="M0 -12L12 0 0 12 -12 0Z"/>' },
  ];
  const marker = (id, x, y) =>
    `<g transform="translate(${x} ${y})" fill="${flows[id].color}">${flows[id].shape}</g>`;

  function route([nodes, steps, labels]) {
    return {
      count: steps.length,
      draw(i) {
        const [a, b, title, note, owner] = steps[i];
        const both = Array.isArray(owner);
        const ids = both ? owner : [owner ?? 2];
        const activeFlow = flows[ids[0]];
        const color = labels && !both ? activeFlow.color : blue;
        const edges = new Set(
          steps.map(([u, v]) => [Math.min(u, v), Math.max(u, v)].join("-")),
        );
        let scene = [...edges]
          .map((key) => {
            const [u, v] = key.split("-");
            return link(nodes[u], nodes[v]);
          })
          .join("");
        if (both) {
          ids.forEach((id, n) => {
            const offset = n ? 13 : -13;
            scene += link(
              [nodes[a][0], nodes[a][1] + offset],
              [nodes[b][0], nodes[b][1] + offset],
              flows[id].color,
              4,
            );
          });
        } else scene += link(nodes[a], nodes[b], color, 4);
        nodes.forEach(([x, y, label], n) => {
          const active = n === a || n === b;
          const endpoint = labels && n < 2;
          const tone = endpoint ? flows[n].color : color;
          const tint = endpoint
            ? flows[n].tint
            : labels && !both
              ? activeFlow.tint
              : pale;
          const w = Math.max(92, label.length * 10 + 18);
          scene +=
            box(
              x - w / 2,
              y - 25,
              w,
              50,
              active ? tint : paper,
              active || endpoint ? tone : line,
            ) + text(x, y + 7, label, active || endpoint ? tone : ink, 18);
        });
        const [x, y, from] = nodes[a],
          [u, v, to] = nodes[b];
        for (const id of ids) {
          scene += `<g data-flow="${id}" stroke="var(--paper)" stroke-width="3" fill="${flows[id].color}">${flows[id].shape}</g>`;
        }
        scene += text(230, 232, title, labels ? color : orange, 22);
        labels?.forEach((label, id) => {
          const left = 7 + id * 227,
            tone = flows[id];
          scene +=
            box(
              left,
              252,
              219,
              46,
              ids.includes(id) ? tone.tint : paper,
              ids.includes(id) ? tone.color : line,
            ) +
            marker(id, left + 22, 275) +
            text(left + 42, 282, label, tone.color, 18, "start");
        });
        const identity =
          labels && !both && owner !== a && owner !== b
            ? "Data " + labels[owner].split(" · ")[0] + " · "
            : "";
        return [
          svg(labels ? 306 : 248, scene),
          identity + from + (both ? " ↔ " : " → ") + to + ". " + note,
          (stage, t) => {
            stage.querySelectorAll("[data-flow]").forEach((dot, n) => {
              const f =
                0.5 +
                (n ? -1 : 1) *
                  (t - 0.5) *
                  (1 - Math.min(104 / Math.abs(u - x), 50 / Math.abs(v - y)));
              const offset = both ? (n ? 13 : -13) : 0;
              dot.setAttribute(
                "transform",
                `translate(${x + (u - x) * f} ${y + (v - y) * f + offset})`,
              );
            });
          },
        ];
      },
    };
  }

  function subnet() {
    const ip = (n) => "." + n;
    return {
      controls:
        '<input type="range" min="24" max="28" value="25" aria-label="Panjang prefiks IPv4">',
      draw(i, input) {
        const prefix = +input.value,
          size = 2 ** (32 - prefix),
          blocks = 256 / size;
        const start = (n) => Math.floor(n / size) * size;
        let s = text(
          230,
          30,
          "/" + prefix + " · 255.255.255." + (256 - size),
          blue,
          23,
        );
        for (let k = 0; k < blocks; k++) {
          const width = 432 / blocks;
          s += box(
            14 + k * width,
            61,
            width - 3,
            46,
            k % 2 ? warm : pale,
            k % 2 ? orange : blue,
            5,
          );
        }
        for (const [j, n] of [20, 150].entries()) {
          const x = 14 + (432 * (n + 0.5)) / 256,
            y = 156 + j * 50;
          const label = (j ? "Printer" : "HP") + " " + ip(n);
          s +=
            link([x, 46], [x, 118], ink, 4) +
            text(x, 138, ip(n), ink, 17) +
            text(14, y + 15, label, ink, 19, "start") +
            text(
              446,
              y + 15,
              "Blok " + ip(start(n)) + " – " + ip(start(n) + size - 1),
              blue,
              19,
              "end",
            );
        }
        return [
          svg(239, s),
          blocks +
            " blok, masing-masing " +
            (size - 2) +
            " alamat perangkat. " +
            (start(20) === start(150)
              ? "HP dan printer satu jaringan."
              : "HP perlu router untuk menjangkau printer."),
        ];
      },
    };
  }

  function cache() {
    return {
      controls:
        '<input type="range" min="0" max="90" step="5" value="30" aria-label="Menit sejak pukul 09.00"><label><input type="checkbox" checked> Foto diganti pukul 09.15</label>',
      draw(i, input, check) {
        const m = +input.value,
          stale = m >= 60,
          changed = check.checked && m >= 15;
        const time =
          (m >= 60 ? "10" : "09") + "." + String(m % 60).padStart(2, "0");
        const status = !m
          ? "200 OK · Unduh pertama"
          : !stale
            ? "Cache lokal"
            : changed
              ? "200 OK · Unduh foto baru"
              : "304 Not Modified";
        const drink = (x, bottle, label) => {
          const d = bottle
            ? "M-10 0h20v21l13 15v53h-46V36l13-15Z"
            : "M-32 15h64l-9 74h-46Z";
          return (
            box(x - 103, 47, 206, 182) +
            text(x, 75, label) +
            `<g transform="translate(${x} 86)" stroke="var(--diagram-c)" stroke-width="4" fill="var(--diagram-soft-c)"><path d="${d}"/><path d="M-20 56h40" stroke-width="10"/></g>` +
            text(x, 210, bottle ? "Botol" : "Gelas", orange)
          );
        };
        return [
          svg(
            244,
            text(230, 31, time + " · " + status, blue, 20) +
              drink(118, stale && changed, "Di laptop") +
              drink(342, changed, "Di server"),
          ),
          !m
            ? "Browser menyimpan foto gelas selama satu jam."
            : !stale
              ? "Salinan masih berlaku. Browser bisa melewati permintaan ke server."
              : changed
                ? "Penanda versi berbeda. Server mengirim foto botol."
                : "Versi sama. Browser memakai lagi foto gelas setelah memeriksa ke server.",
        ];
      },
    };
  }

  function indeks() {
    const titles = [
      "Menyeduh kopi dengan sendok tanpa timbangan",
      "Memilih timbangan kopi",
      "Membersihkan sendok kopi",
    ];
    const index = new Map();
    titles.forEach((title, id) =>
      title
        .toLowerCase()
        .split(" ")
        .forEach((word) => {
          if (!index.has(word)) index.set(word, new Set());
          index.get(word).add(id);
        }),
    );
    return {
      controls:
        '<input type="search" value="kopi sendok" placeholder="Misalnya, kopi timbangan" aria-label="Kata dalam judul">',
      draw(i, input) {
        const words = input.value
          .toLowerCase()
          .trim()
          .split(/\s+/)
          .filter(Boolean);
        const matches = titles.map((_, id) =>
          words.every((w) => index.get(w)?.has(id)),
        );
        const rows = titles.map(
          (title, id) =>
            `<div class="lab-result ${matches[id] ? "hit" : ""}">${matches[id] ? "✓" : "–"} ${"ABC"[id]}. ${title}</div>`,
        );
        return [
          rows.join(""),
          words.length
            ? matches.filter(Boolean).length + " judul memuat semua kata."
            : "Ketik kata untuk menyaring judul.",
        ];
      },
    };
  }

  function skrip() {
    return {
      controls:
        '<input type="range" min="1" max="9" value="4" aria-label="Durasi unduh skrip">',
      draw(i, input) {
        const d = +input.value;
        let s = text(230, 27, "Durasi unduh · " + d + " satuan", blue);
        ["Biasa", "async", "defer"].forEach((name, j) => {
          const y = 50 + 90 * j,
            run = j === 2 ? Math.max(8, 2 + d) : 2 + d;
          const bar = (start, end, row, color) =>
            box(
              100 + start * 18,
              y + row * 28,
              (end - start) * 18,
              21,
              color,
              color,
              4,
            );
          s +=
            text(6, y + 21, name, ink, 19, "start") +
            bar(2, 2 + d, 1, orange) +
            bar(run, run + 2, 0, "#19866c");
          if (j === 0) s += bar(0, 2, 0, blue) + bar(run + 2, run + 8, 0, blue);
          else if (j === 1 && run < 8)
            s += bar(0, run, 0, blue) + bar(run + 2, 10, 0, blue);
          else s += bar(0, 8, 0, blue);
        });
        return [
          svg(326, s + text(230, 307, "Waktu berjalan ke kanan →", ink, 18)),
          "Biru = baca HTML. Oranye = unduh skrip. Hijau = jalankan skrip. " +
            (d < 6
              ? "Skrip async memotong pembacaan HTML."
              : "Skrip async siap saat atau setelah HTML selesai dibaca."),
        ];
      },
    };
  }

  function jitter() {
    return {
      count: 7,
      duration: 1200,
      controls:
        '<label>Waktu tunggu<select><option value="20">20 ms</option><option value="80">80 ms</option></select></label>',
      draw(i, input) {
        const wait = +input.value,
          now = i * 20;
        let s = text(230, 30, "Waktu · " + now + " ms", blue, 23);
        const events = [];
        [0, 80, 40].forEach((arrival, j) => {
          const play = wait + j * 20,
            y = 68 + j * 59;
          const missed = arrival > play && now >= play;
          const state = missed
            ? "Terlewat"
            : now >= play
              ? "Diputar"
              : now >= arrival
                ? "Menunggu"
                : "Di jalan";
          s +=
            box(6, y - 25, 448, 50, missed ? warm : paper) +
            marker(j, 27, y) +
            text(48, y + 7, "Paket " + (j + 1), flows[j].color, 18, "start") +
            text(205, y + 7, "Tiba " + arrival + " ms", blue, 18) +
            text(439, y + 7, state, missed ? orange : ink, 18, "end");
          if (now === arrival) events.push("Paket " + (j + 1) + " tiba.");
          if (now === play)
            events.push(
              "Giliran paket " +
                (j + 1) +
                (missed ? " terlewat." : " diputar."),
            );
        });
        return [
          svg(
            254,
            s +
              text(
                230,
                242,
                "Jadwal putar · " +
                  [wait, wait + 20, wait + 40].join(" / ") +
                  " ms",
                ink,
                18,
              ),
          ),
          events.join(" ") ||
            (now > wait + 40
              ? "Pemutaran selesai."
              : "Aplikasi menampung suara sebelum diputar."),
        ];
      },
    };
  }

  function http() {
    const notes = [
      "Dua foto sedang diunduh. Masing-masing terdiri dari tiga bagian.",
      "Bagian A2 hilang. A1 dan B1 sudah diterima.",
      "B2 dan B3 sudah tiba. TCP masih menunggu A2, sedangkan QUIC bisa menyerahkan foto B lengkap.",
      "A2 dikirim ulang dan tiba. Kedua foto kini bisa ditampilkan.",
    ];
    return {
      count: 4,
      draw(i) {
        let s = "";
        ["HTTP/2", "HTTP/3"].forEach((name, k) => {
          const y = 12 + k * 148;
          s += box(6, y, 448, 138) + text(20, y + 29, name, ink, 21, "start");
          for (let j = 0; j < 2; j++) {
            const ready = i === 3 || (i === 2 && k && j);
            const lost = !j && i > 0 && i < 3;
            const held = i === 2 && !k;
            const row = y + 62 + j * 46;
            for (let n = 1; n <= 3; n++) {
              const missing = lost && n === 2,
                arrived = !missing && (i >= 2 || (i === 1 && n === 1));
              s +=
                box(
                  18 + (n - 1) * 63,
                  row - 20,
                  55,
                  37,
                  missing ? warm : arrived ? flows[j].tint : paper,
                  flows[j].color,
                  j ? 3 : 18,
                ) +
                text(
                  45 + (n - 1) * 63,
                  row + 5,
                  (j ? "B" : "A") + n,
                  flows[j].color,
                );
            }
            s += text(
              326,
              row + 5,
              ready
                ? "Foto siap"
                : lost
                  ? "A2 hilang"
                  : held
                    ? "Tertahan TCP"
                    : "Mengunduh",
              ready ? flows[j].color : lost || held ? orange : ink,
              19,
            );
          }
        });
        return [svg(308, s), notes[i]];
      },
    };
  }

  function poster() {
    return {
      count: 2,
      duration: 2600,
      draw(i) {
        let s = "";
        ["Tanpa ruang", "Ruang siap"].forEach((name, j) => {
          const x = 8 + 228 * j,
            y = i || j ? 224 : 84;
          s +=
            box(x, 6, 216, 260) +
            text(x + 108, 36, name, ink, 20) +
            text(x + 108, 65, "Studio 2 · 19.00", blue, 17);
          if (i || j)
            s +=
              box(x + 62, 76, 92, 138, i ? pale : paper, line) +
              (i
                ? `<circle cx="${x + 120}" cy="112" r="14" fill="var(--diagram-c)"/><path d="M${x + 62} 191l34-57 18 26 13-17 27 48v12h-92Z" fill="var(--diagram-b)"/>`
                : text(x + 108, 149, "Memuat", ink, 17));
          s +=
            box(x + 14, y - 4, 188, 38, blue, blue) +
            text(x + 108, y + 22, "Pilih kursi", paper, 18);
        });
        return [
          svg(276, s),
          i
            ? "Poster tiba. Tombol di kiri turun, tombol di kanan tetap."
            : "Poster belum tiba. Kolom kanan sudah menyediakan ruang.",
        ];
      },
    };
  }

  function roaming() {
    const places = [
      [
        "Rumah",
        "192.168.1.35",
        "203.0.113.8",
        "Laptop di rumah bisa mencoba alamat lokal HP.",
      ],
      [
        "Seluler",
        "100.64.7.9",
        "198.51.100.24",
        "HP memakai jalur operator. Alamat Wi-Fi rumah tidak ikut pindah.",
      ],
      [
        "Kedai",
        "10.0.0.8",
        "192.0.2.17",
        "Jaringan kedai memberi alamat baru. Wi-Fi tamu bisa membatasi akses antarperangkat.",
      ],
    ];
    return {
      count: 3,
      draw(i) {
        const [name, local, external, note] = places[i];
        let s = link([75, 44], [385, 44]);
        places.forEach(([place], j) => {
          const x = 75 + j * 155;
          s +=
            box(x - 67, 15, 134, 58, i === j ? blue : paper) +
            text(x, 51, place, i === j ? paper : ink, 19);
        });
        s +=
          link([75 + i * 155, 74], [230, 109], blue, 4) +
          box(11, 109, 438, 116) +
          text(230, 136, "HP di jaringan " + name, blue) +
          text(230, 171, "IP perangkat · " + local, ink, 20) +
          text(230, 204, "Dilihat situs · " + external, orange, 20);
        return [svg(236, s), note];
      },
    };
  }

  function ipv6() {
    const examples = [
      "2001:db8::42",
      "2001:db8:7::42",
      "2001:db8::7:0:0:42",
      "2001:db8:0:7::42",
    ];
    return {
      controls: '<label>Alamat <select>' +
        examples.map((ip) => `<option>${ip}</option>`).join("") +
        "</select></label>",
      draw(_, input) {
        const [left, right] = examples[input.selectedIndex]
          .split("::").map((s) => s.split(":"));
        const shown = left.length + right.length;
        const missing = 8 - shown;
        const blocks = [...left, ...Array(missing).fill("0"), ...right];
        let scene = text(230, 28, `8 − ${shown} = ${missing} blok dari ::`);
        blocks.forEach((block, i) => {
          const x = 8 + (i % 4) * 112, y = 47 + Math.floor(i / 4) * 94;
          const hidden = i >= left.length && i < left.length + missing;
          scene += box(x, y, 106, 82, hidden ? pale : paper, hidden ? blue : line) +
            text(x + 53, y + 24, `Blok ${i + 1}`, ink, 17) +
            text(x + 53, y + 49, block.padStart(4, "0"), ink, 22) +
            text(x + 53, y + 71, hidden ? "dari ::" : "terlihat", ink, 16);
        });
        return [svg(232, scene),
          `${left.length} blok di kiri dan ${right.length} di kanan. Tanda :: mewakili ${missing} blok nol. Alamat lengkapnya ${blocks.map((b) => b.padStart(4, "0")).join(":")}`];
      },
    };
  }

  function zona() {
    return {
      controls: '<label>Tujuan <select><option>fe80::1%12</option><option>fe80::1%7</option></select></label>',
      draw(_, input) {
        const cable = input.selectedIndex === 1;
        const [id, device, adapter] = cable
          ? [7, "Kamera", "Ethernet"]
          : [12, "Router", "Wi-Fi"];
        const scene = box(6, 10, 132, 110) +
          text(72, 44, "Laptop") + text(72, 72, adapter) +
          text(72, 100, "Idx " + id) +
          link([138, 65], [314, 65], blue, 4) +
          '<path d="M302 55 L320 65 L302 75Z" fill="var(--diagram-b)"/>' +
          text(229, 46, "Link terpilih", ink, 17) +
          box(320, 10, 134, 110, pale, blue) +
          text(387, 56, device) + text(387, 87, "fe80::1");
        return [svg(130, scene),
          `%${id} memilih ${adapter} di laptop. Di link ini, fe80::1 milik ${device.toLowerCase()}. Angka ${id} tidak ikut dikirim.`];
      },
    };
  }

  const interactive = {
    relatif() {
      return {
        controls: '<label>Halaman <select><option>/album/bali</option><option>/album/bali/</option></select></label>' +
          '<label>Isi src <select><option>laut.jpg</option><option>../laut.jpg</option><option>/laut.jpg</option></select></label>',
        draw(_, page, source) {
          const base = new URL(page.value, "https://foto.example");
          const target = new URL(source.value, base).pathname;
          const start = new URL(".", base).pathname;
          const found = target === "/album/bali/laut.jpg";
          const reason = [
            "Browser memakai direktori " + start + " untuk mencari foto.",
            "Dari " + start + " naik satu tingkat, lalu tambahkan nama foto.",
            "Garis miring di awal src memilih akar situs.",
          ][source.selectedIndex];
          const status = found ? "200 · Foto tampil" : "404 · Foto tidak ditemukan";
          const scene = text(112, 27, "Direktori halaman", ink, 18) + text(347, 27, "Isi src", ink, 18) +
            box(15, 41, 195, 49, pale, blue) + text(112, 73, start, blue) +
            box(250, 41, 195, 49) + text(347, 73, source.value) +
            text(230, 122, "Alamat yang diminta") +
            box(15, 137, 430, 50, found ? pale : warm, found ? blue : orange) +
            text(230, 170, target) + text(230, 221, status, found ? blue : orange);
          return [svg(235, scene), reason + " Hasilnya " + target + " (" + status + ")."];
        },
      };
    },
    grupdad() {
      return {
        controls: '<label>Akhiran printer <select><option>0000:0042</option><option>0100:0042</option><option>0100:0043</option></select></label>',
        draw(step, suffix) {
          const [high, low] = suffix.value.split(":");
          const tail = high.slice(-2) + ":" + low;
          const group = "ff02::1:ff" + tail.slice(0, 2) + ":" + low.replace(/^0+/, "");
          const scene =
            text(230, 28, "Dua kelompok terakhir") +
            box(174, 42, 155, 50, pale, blue) +
            text(169, 76, high.slice(0, 2), ink, 26, "end") +
            text(250, 76, tail, blue, 26) +
            text(230, 128, "↓ Salin 24 bit terakhir", blue) +
            text(174, 169, "ff02::1:ff", ink, 26, "end") +
            text(174, 169, tail, blue, 26, "start");
          return [svg(184, scene), "Grup " + group + ". " + [
            "Alamat printer sama persis dengan target laptop.",
            "Grup sama, tetapi alamat lengkap berbeda.",
            "Digit terakhir berubah. Grup printer ikut berubah.",
          ][suffix.selectedIndex]];
        },
      };
    },
    dad() {
      return {
        count: 4,
        previewEnd: true,
        controls: '<label>Alamat printer <select><option>Sama persis</option><option>Hanya grup sama</option></select></label>',
        draw(step, choice) {
          const match = choice.selectedIndex === 0;
          const target = "2001:db8:7::42";
          const printer = match ? target : "2001:db8:7::100:42";
          const reply = step === 2 && match;
          const asking = step === 1;
          const packet = (x, y) => reply
            ? box(x - 10, y - 10, 20, 20, orange, orange, 1)
            : `<circle cx="${x}" cy="${y}" r="11" fill="${blue}"/>`;
          let scene =
            text(230, 25, "Calon laptop · " + target) +
            text(230, 55, "Printer · " + printer) +
            box(6, 89, 108, 64) + text(60, 128, "Laptop") +
            box(346, 89, 108, 64) + text(400, 128, "Printer") +
            link([114, 121], [346, 121]) +
            text(230, 103, asking ? "NS →" : reply ? "← NA" : "Satu LAN") +
            text(230, 191, [
              "Calon belum dipakai",
              ":: → ff02::1:ff00:42",
              match ? "NA ke semua · ff02::1" : "Menunggu · tanpa NA",
              match ? "Duplikat · dibatalkan" : "Lolos · alamat dipakai",
            ][step], reply ? orange : blue, 22) +
            `<circle cx="32" cy="230" r="9" fill="${blue}"/>` +
            text(50, 236, "NS · pertanyaan", ink, 17, "start") +
            box(232, 221, 18, 18, orange, orange, 1) +
            text(260, 236, "NA · pengumuman", ink, 17, "start");
          if (asking || reply) scene += '<g class="dad-msg">' + packet(0, 121) + "</g>";
          const note = [
            "Laptop menyiapkan calon alamat. Printer sudah memakai " + printer + ".",
            "Laptop bertanya dari :: ke grup. Target NS adalah " + target + ".",
            match ? "Target cocok. Printer mengumumkan alamatnya ke semua perangkat di link ini."
              : "Printer ikut grup, tetapi target berbeda. Laptop menunggu tanpa balasan.",
            match ? "Laptop menerima NA untuk calon alamatnya. Alamat itu batal dipakai."
              : "Waktu tunggu habis tanpa tanda duplikat. Laptop memakai " + target + ".",
          ][step];
          return [svg(254, scene), note, asking || reply ? (stage, t) => {
            const x = 127 + 206 * (reply ? 1 - t : t);
            stage.querySelector(".dad-msg").setAttribute("transform", "translate(" + x + " 0)");
          } : undefined];
        },
      };
    },
    dns64() {
      return {
        controls: '<label>Catatan situs <select><option>Hanya A</option><option>A dan AAAA</option></select></label>',
        draw(step, records) {
          const native = records.selectedIndex === 1;
          const scene =
            box(10, 5, 440, 78) +
            text(230, 35, "A · 192.0.2.33") +
            text(230, 65, native ? "AAAA · 2001:db8:7::80" : "AAAA · kosong") +
            text(230, 118, native ? "↓ Teruskan AAAA asli" : "↓ Gabungkan prefiks dan IPv4", blue) +
            box(10, 141, 440, 62, pale, blue) +
            (native ? text(230, 180, "2001:db8:7::80", blue, 23) :
              text(258, 180, "2001:db8:64::", blue, 23, "end") +
              text(258, 180, "c000:221", orange, 23, "start"));
          return [svg(214, scene), native
            ? "HP menerima IPv6 asli. Tidak perlu menyisipkan IPv4."
            : "HP menerima AAAA sintetis. Bagian c000:221 memuat 192.0.2.33."];
        },
      };
    },
    nat64() {
      const phone = "[2001:db8:1::5]:51000";
      const target = "[2001:db8:64::c000:221]:443";
      const gateway = "203.0.113.9:40001";
      const server = "192.0.2.33:443";
      const steps = [
        [0, 1, phone, target, "HP mengirim paket IPv6 ke alamat hasil DNS64."],
        [1, 2, gateway, server, "NAT64 mencatat pasangan port TCP 51000 dan 40001, lalu meneruskan paket IPv4."],
        [2, 1, server, gateway, "Server membalas lewat IPv4 ke port 40001 milik NAT64."],
        [1, 0, target, phone, "NAT64 menemukan pasangan port tadi dan mengirim balasan IPv6 ke HP di port 51000."],
      ];
      const nodes = ["HP", "NAT64", "Server"];
      const x = (i) => 55 + 175 * i;
      return {
        count: steps.length,
        previewEnd: true,
        draw(i) {
          const [a, b, src, dst, note] = steps[i];
          const direction = b - a;
          const tone = flows[0].color;
          let scene = text(143, 27, "IPv6") + text(317, 27, "IPv4") +
            link([55, 69], [405, 69]) + link([x(a), 69], [x(b), 69], tone, 4);
          nodes.forEach((name, n) => {
            scene += box(x(n) - 48, 44, 96, 50, paper, n === a || n === b ? tone : line) +
              text(x(n), 76, name, ink, 18);
          });
          scene += `<g data-packet fill="${tone}">${flows[0].shape}</g>` +
            marker(0, 117, 126) +
            text(250, 133, "Jadwal bus · TCP", tone) +
            text(230, 170, nodes[a] + " → " + nodes[b]) +
            box(8, 189, 444, 100) +
            text(20, 226, "Asal", tone, 18, "start") + text(433, 226, src, ink, 18, "end") +
            text(20, 268, "Tujuan", tone, 18, "start") + text(433, 268, dst, ink, 18, "end");
          return [svg(300, scene), note, (stage, t) => {
            const pos = x(a) + direction * (62 + 51 * t);
            stage.querySelector("[data-packet]").setAttribute("transform", `translate(${pos} 69)`);
          }];
        },
      };
    },
    rute() {
      const routes = [
        [[], "Router ISP"],
        [["2001", "db8", "42"], "Pusat kampus"],
        [["2001", "db8", "42", "7"], "Router lab"],
      ];
      const targets = ["2001:db8:42:7::25", "2001:db8:42:8::25", "2001:db8:43:7::25"];
      return {
        controls:
          '<label>Tujuan <select><option>Printer lab</option><option>Printer perpustakaan</option><option>Server luar kampus</option></select></label>' +
          '<label><input type="checkbox" checked> Rute lab aktif</label>',
        draw(step, select, lab) {
          const address = targets[select.selectedIndex];
          const groups = address.split(":");
          const matches = routes.map(([prefix], i) =>
            (i !== 2 || lab.checked) && prefix.every((part, j) => part === groups[j]),
          );
          const winner = matches.lastIndexOf(true);
          let scene = text(230, 30, address, blue, 23);
          routes.forEach(([prefix, name], i) => {
            const y = 48 + i * 76;
            const chosen = i === winner;
            const status = chosen ? "Dipilih" : matches[i] ? "Cocok" :
              i === 2 && !lab.checked ? "Nonaktif" : "Tidak cocok";
            scene += box(10, y, 440, 68, chosen ? pale : paper, chosen ? blue : line) +
              text(24, y + 27, prefix.join(":") + "::/" + prefix.length * 16, ink, 19, "start") +
              text(24, y + 53, name, ink, 18, "start") +
              text(436, y + 41, status, chosen ? blue : ink, 18, "end");
          });
          const reason = winner === 2 ? "Ke router lab. Prefiks /64 cocok hingga kelompok keempat." :
            winner === 0 ? "Ke router ISP lewat ::/0. Kelompok ketiga bernilai 43, bukan 42." :
            "Ke pusat kampus lewat /48. " + (lab.checked ? "Kelompok keempat bernilai 8, bukan 7." : "Rute /64 sedang nonaktif.");
          return [svg(278, scene), address + " · " + reason];
        },
      };
    },
    mtu() {
      // Heights represent the entire IPv6 packet, including the headers.
      const height = bytes => bytes * 0.08;
      const floor = 249;
      const gate = (x, bytes, label) => {
        const y = floor - height(bytes);
        return text(x, 85, "MTU " + label, ink, 18) +
          box(x-9,96,18,y-96,ink,ink,2) +
          link([x-23,y-2],[x+23,y-2],orange,4) +
          `<path d="M${x} ${y}V${floor}" stroke="${ink}" stroke-dasharray="4 5" opacity=".42"/>`;
      };
      const packet = (bytes,x,id) => {
        const h = height(bytes);
        return `<g data-packet="${bytes}" transform="translate(${x} 0)">
          <rect x="-31" y="${floor-h}" width="62" height="${h}" rx="3" fill="${blue}"/>
          ${text(0,bytes===160?floor-h-9:floor-h/2+6,id,bytes===160?blue:paper,18)}
        </g>`;
      };
      const common = [
        ["1.500 byte → router","Paket muat di gerbang pertama. Di depan router, tingginya melebihi gerbang kedua sebesar 100 byte."],
        ["Paket dibuang seluruhnya","Router tidak memotong paket. Tak satu pun bagian paket ini mencapai server."],
      ];
      const success = [
        ["Packet Too Big → laptop","Router memberi tahu laptop bahwa MTU berikutnya 1.400 byte."],
        ["Laptop mengemas ulang","Data 1.440 byte dibagi menjadi 1.340 dan 100 byte. Tiap paket mendapat 60 byte header baru."],
        ["Paket A · 1.400 byte","Paket pertama pas di gerbang kedua. Masih ada 100 byte data yang harus dikirim."],
        ["Paket B · 160 byte","Paket kedua membawa sisa 100 byte data. Seluruh 1.440 byte data tadi kini sampai."],
      ];
      const failure = [
        ["Pesan tertahan di firewall","Laptop tidak menerima informasi MTU 1.400 byte dari router."],
        ["Kirim ulang · 1.500 byte","Setelah menunggu, laptop mencoba lagi dengan ukuran yang sama."],
        ["Paket kembali dibuang","Gerbang kedua tetap terlalu rendah. Server belum menerima data ini."],
      ];
      return {
        count: 6,
        previewEnd: true,
        controls: '<label>Pesan Packet Too Big <select><option>Sampai</option><option>Terhalang</option></select></label>',
        draw(step, select) {
          const blocked = select.selectedIndex === 1;
          const steps = common.concat(blocked ? failure : success);
          this.count = steps.length;
          const [title,note] = steps[step];
          const drop = step===1 || (blocked && step===4);
          const reply = step===2;
          const repack = step===3 && !blocked;
          const last = step===5;
          const bytes = last ? 160 : step===4 && !blocked ? 1400 : 1500;
          const start = drop || reply ? 230 : bytes===1400 ? 110 : 44;
          const end = reply ? (blocked ? 158 : 44) : bytes===1500 ? 230 : 416;
          let scene = box(14,12,17,17,blue,blue,1) + text(41,27,"Data foto",ink,18,"start")
            + `<circle cx="237" cy="21" r="10" fill="${orange}"/>` + text(256,27,"Packet Too Big",ink,18,"start")
            + text(230,57,"Unggah →",blue,18)
            + gate(145,1500,"1.500") + gate(315,1400,"1.400")
            + link([10,floor+2],[450,floor+2],ink,3)
            + text(44,278,"Laptop") + text(230,278,"Router") + text(416,278,"Server")
            + link([230,310],[44,310],line,4)
            + text(188,316,"←",orange,22);
          if (step === 0 || (blocked && step === 3)) {
            // Extend the second threshold toward the router for a direct comparison.
            scene += `<path d="M262 129H283M262 137H315" stroke="${orange}" stroke-width="2" stroke-dasharray="4 3"/>`
              + text(239,116,"+100 B",orange,17);
          }
          if (reply) {
            scene += `<circle data-reply cx="${start}" cy="310" r="11" fill="${orange}"/>`;
            if (blocked) scene += box(129,290,12,40,orange,orange,1)+text(135,351,"Firewall",orange,18);
          } else if (repack) {
            scene += packet(1400,110,"A") + packet(160,44,"B");
          } else {
            scene += packet(bytes,start,last?"B":bytes===1400?"A":"1.500");
            if (bytes===1400) scene+=packet(160,44,"B");
            if (drop) scene += `<g data-drop stroke="${orange}" stroke-width="9" stroke-linecap="round"><path d="M208 167l44 44m0-44-44 44"/></g>`;
          }
          scene += text(230,384,title,drop||reply?orange:blue,22);
          return [svg(400,scene),note,(stage,t)=>{
            if (repack) return;
            const x = start + (end-start)*t;
            if (reply) stage.querySelector("[data-reply]").setAttribute("cx",x);
            else {
              const data = stage.querySelector("[data-packet]");
              data.setAttribute("transform",`translate(${x} 0)`);
              if(drop){
                data.style.opacity=Math.max(0,1-t*2);
                stage.querySelector("[data-drop]").style.opacity=Math.min(1,t*3);
              }
            }
          }];
        },
      };
    },
    balapip() {
      return {
        count: 3,
        controls: '<label>Waktu sambung IPv6 <select><option>500 ms</option><option>280 ms</option><option>80 ms</option></select></label>',
        draw(step, select) {
          const six = [500, 280, 80][select.selectedIndex];
          const now = [0, six < 250 ? 40 : 250, Math.min(six, 310)][step];
          const done = step === 2, started = now >= 250;
          const wins = six < 310;
          const state6 = !done ? "Mencoba" : wins ? "Tersambung" : "Dibatalkan";
          const state4 = !done ? started ? "Mencoba" : "Menunggu"
            : !started ? "Tidak dicoba" : wins ? "Dibatalkan" : "Tersambung";
          const circle = (x, y) => `<circle cx="${x}" cy="${y}" r="8" fill="${blue}"/>`;
          const square = (x, y) => box(x - 7, y - 7, 14, 14, orange, orange, 0);
          const x = ms => 40 + ms * 1.2;
          const scene = text(230, 28, "Waktu sejak mulai · " + now + " ms") +
            link([x(250), 162], [x(250), 204]) +
            circle(24, 64) + text(48, 71, "IPv6 · " + six + " ms", ink, 19, "start") +
            text(438, 71, state6, ink, 19, "end") +
            square(24, 141) + text(48, 148, "IPv4 · 60 ms", ink, 19, "start") +
            text(438, 148, state4, ink, 19, "end") +
            link([40, 100], [412, 100]) + link([40, 177], [412, 177]) +
            link([40, 100], [x(now), 100], blue, 8) + circle(x(now), 100) +
            (started ? link([x(250), 177], [x(now), 177], orange, 8) + square(x(now), 177) : "") +
            [0, 250, 310].map(t => text(x(t), 225, t + " ms", ink, 16)).join("");
          const note = !step ? "IPv6 mulai duluan. IPv4 menunggu giliran."
            : !done ? started ? "250 ms berlalu. IPv4 ikut mencoba, IPv6 tetap berjalan."
              : "Baru 40 ms berlalu. IPv4 masih menunggu giliran."
            : !started ? "IPv6 siap pada 80 ms, sebelum giliran IPv4."
            : wins ? "IPv6 siap pada 280 ms. IPv4 dibatalkan setelah berjalan 30 ms."
            : "IPv4 siap pada 310 ms (250 + 60). Browser membatalkan percobaan IPv6.";
          return [svg(240, scene), note];
        },
      };
    },
    umuripv6() {
      const times = [
        ["09.50", 10, 70, "Unduhan dimulai memakai A. Kedua hitungan masih berjalan."],
        ["10.00", 0, 60, "A berstatus deprecated. Unduhan tetap memakai A, koneksi baru memakai B."],
        ["11.00", 0, 0, "A kedaluwarsa. Untuk melanjutkan unduhan, aplikasi perlu membuat koneksi baru."],
      ];
      return {
        count: times.length,
        duration: 6000,
        draw(step) {
          const [time, preferred, valid, note] = times[step];
          const meter = (y, label, minutes, color) =>
            text(20, y, label, ink, 19, "start") +
            text(440, y, minutes + " menit", ink, 19, "end") +
            box(20, y + 10, 420, 16) +
            (minutes ? box(20, y + 10, minutes * 6, 16, color, color, 6) : "");
          return [svg(268,
            text(230, 30, time + " · Sisa waktu alamat A") +
            meter(68, "Preferred", preferred, blue) +
            meter(130, "Valid", valid, orange) +
            text(230, 201, "Unduhan lama · " + (valid ? "A" : "terputus")) +
            text(230, 241, "Koneksi baru · " + (preferred ? "A" : "B"))),
            time + " · " + note];
        },
      };
    },
    delegasi() {
      return {
        controls: '<label>Blok dari ISP <select><option>/56</option><option>/60</option><option>/64</option></select></label>',
        draw(_, input) {
          const bits = 64 - Number(input.value.slice(1));
          const total = 2 ** bits;
          const end = (0xab00 + total - 1).toString(16);
          let scene = text(230, 26, "Kelompok keempat");
          [...end].forEach((digit, i) => {
            const fixed = i < 4 - bits / 4;
            const x = 14 + i * 110;
            scene += box(x, 42, 102, 76, fixed ? pale : warm, fixed ? blue : orange) +
              text(x + 51, 75, fixed ? digit : "0–f", ink, 26) +
              text(x + 51, 103, fixed ? "ISP" : "Router", ink, 17);
          });
          return [svg(210, scene +
            text(230, 154, total + " jaringan /64", ink, 23) +
            text(230, 190, "Terakhir · 2001:db8:1234:" + end + "::/64", ink, 18)),
            bits ? `Ada ${bits} bit untuk memilih jaringan. Setelah dipakai keluarga, tamu, dan kamera, tersisa ${total - 3} jaringan /64.`
              : "Semua 64 bit sudah tetap. Setelah dipakai keluarga, tidak ada /64 lain untuk tamu dan kamera."];
        },
      };
    },
    zona,
    ipv6,
    subnet,
    cache,
    indeks,
    skrip,
    jitter,
    http,
    poster,
    roaming,
  };
  for (const figure of document.querySelectorAll("[data-lab]")) {
    const key = figure.dataset.lab;
    if (!Object.hasOwn(lessons, key) && !Object.hasOwn(interactive, key)) {
      console.error("Simulasi tidak dikenal", key);
      continue;
    }
    const lab = lessons[key] ? route(lessons[key]) : interactive[key]();
    const get = (selector) => figure.querySelector(selector);
    const stage = get(".lab-stage"),
      note = get(".lab-note"),
      controls = get(".lab-input");
    controls.innerHTML = lab.controls || "";
    let step = 0,
      elapsed = 0,
      last = 0,
      frame = 0,
      motion,
      visible = false;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let playing = !!lab.count && !reduced.matches;
    const duration = lab.duration || 3600;
    function render() {
      const [scene, caption, animate] = lab.draw(
        step,
        ...controls.querySelectorAll("input,select"),
      );
      stage.innerHTML = scene;
      note.textContent =
        (lab.count ? step + 1 + " / " + lab.count + " · " : "") + caption;
      motion = animate;
      elapsed = 0;
      motion?.(stage, lab.previewEnd && !playing ? 1 : 0);
    }
    function tick(now) {
      if (last) elapsed += Math.min(100, now - last);
      last = now;
      if (elapsed >= duration) {
        step = (step + 1) % lab.count;
        render();
      }
      motion?.(stage, Math.min(1, elapsed / (duration * 0.75)));
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(frame);
      last = 0;
      if (playing && visible) frame = requestAnimationFrame(tick);
      get(".lab-play").textContent = playing ? "Jeda" : "Putar";
      note.setAttribute("aria-live", playing ? "off" : "polite");
    }
    if (lab.count) {
      get(".lab-buttons").innerHTML =
        '<button type="button" class="lab-play"></button><button type="button" class="lab-next">Lanjut</button><button type="button" class="lab-reset">Ulangi</button>';
      get(".lab-play").onclick = () => {
        playing = !playing;
        sync();
      };
      get(".lab-next").onclick = () => {
        playing = false;
        sync();
        step = (step + 1) % lab.count;
        render();
      };
      get(".lab-reset").onclick = () => {
        step = 0;
        playing = !reduced.matches;
        render();
        sync();
      };
      reduced.addEventListener("change", () => {
        playing = !reduced.matches;
        sync();
      });
      new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        sync();
      }).observe(figure);
      sync();
    } else note.setAttribute("aria-live", "polite");
    controls.oninput = () => {
      step = 0;
      render();
    };
    render();
    get(".lab-ui").hidden = false;
  }
})();
