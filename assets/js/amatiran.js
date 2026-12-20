(() => {
  const get = (selector) => document.querySelector(selector);
  const all = (selector) => Array.from(document.querySelectorAll(selector));
  const menu = get("#topicMenu");
  const topics = get("#topics");
  const burger = get("#burger");
  const navbar = get("#navbar");

  function showTopics(open) {
    topics.setAttribute("aria-expanded", String(open));
    menu.hidden = !open;
  }
  function expand(open) {
    navbar.classList.toggle("expanded", open);
    burger.setAttribute("aria-expanded", String(open));
    showTopics(open);
  }
  burger.onclick = () => expand(!navbar.classList.contains("expanded"));
  topics.onclick = () => showTopics(menu.hidden);
  document.addEventListener("click", (event) => {
    if (!event.target.closest("#navbar") || event.target.closest("a"))
      expand(false);
  });
  matchMedia("(max-width: 675px)").addEventListener("change", () =>
    expand(false),
  );

  // Simpan URL saja agar judul dan ringkasan selalu mengikuti hasil build terbaru.
  const storageKey = "amatiran-saved";
  function readSaved() {
    try {
      const paths = JSON.parse(localStorage.getItem(storageKey) || "[]");
      return new Set(paths.map(path =>
        path.replace(/\/artikel\/cara-kerja-[^/]+\/([^/]+)\/$/, "/artikel/$1/")
      ));
    } catch {
      return new Set();
    }
  }
  let saved = readSaved();
  const buttons = all("[data-save]");
  const library = get("#library");
  const cards = all(".tile");
  const filters = all("[data-filter]");
  const pageSize = Number(library?.dataset.size) || 6;
  let limit = pageSize;
  let topic = "";

  function refresh() {
    for (const button of buttons) {
      const active = saved.has(button.dataset.save);
      button.setAttribute("aria-pressed", String(active));
      button.setAttribute(
        "aria-label",
        active ? "Hapus dari tersimpan" : "Simpan artikel",
      );
      const label = button.querySelector("span");
      if (label) label.textContent = active ? "Tersimpan" : "Simpan";
    }
    if (!library) return;
    const onlySaved = location.hash === "#tersimpan";
    get("#homeLink").classList.toggle("current", !onlySaved);
    get("#saved").classList.toggle("current", onlySaved);
    if (get("#lead")) get("#lead").hidden = onlySaved;
    get(".libtop h2").textContent = onlySaved
      ? "Artikel tersimpan"
      : "Jelajahi artikel";
    get(".filters").hidden = onlySaved;
    for (const button of filters) {
      button.setAttribute(
        "aria-pressed",
        String(topic === button.dataset.filter),
      );
    }
    let count = 0;
    for (const card of cards) {
      const matches = onlySaved
        ? saved.has(card.querySelector("[data-save]").dataset.save)
        : !topic || card.dataset.topics.split(" ").includes(topic);
      if (matches) count++;
      card.hidden = !matches || (!onlySaved && count > limit);
    }
    get("#more").hidden = onlySaved || count <= limit;
    get("#empty").hidden = !onlySaved || count > 0;
  }

  for (const button of buttons) {
    button.onclick = () => {
      const id = button.dataset.save;
      if (saved.has(id)) saved.delete(id);
      else saved.add(id);
      try {
        localStorage.setItem(storageKey, JSON.stringify([...saved]));
      } catch {
        // Tetap bisa dipakai di halaman saat ini saat penyimpanan lokal diblokir.
      }
      refresh();
    };
  }
  for (const button of filters) {
    button.onclick = () => {
      topic = button.dataset.filter;
      limit = pageSize;
      refresh();
    };
  }
  if (library) {
    get("#more").onclick = () => {
      limit += pageSize;
      refresh();
    };
    window.addEventListener("hashchange", () => {
      refresh();
      if (location.hash === "#tersimpan") window.scrollTo(0, 0);
    });
  }
  function sync() {
    saved = readSaved();
    refresh();
  }
  window.addEventListener("storage", sync);
  window.addEventListener("pageshow", sync);
  refresh();

  const dialog = get("#finder");
  const input = dialog.querySelector("input");
  const matches = get("#matches");
  let index;
  function search() {
    if (!index) return;
    const terms = input.value.trim().toLowerCase().split(/\s+/);
    matches.replaceChildren();
    for (const item of index) {
      const text = [item.title, item.topic, item.summary, item.tags, item.url]
        .join(" ")
        .toLowerCase();
      if (!terms.every((term) => text.includes(term))) continue;
      const link = document.createElement("a");
      link.href = item.url;
      const label = document.createElement("small");
      label.textContent = item.topic;
      link.append(label, item.title);
      matches.append(link);
    }
    if (!matches.childElementCount)
      matches.textContent = "Artikel tidak ditemukan. Coba kata lain.";
    matches.scrollTop = 0;
  }
  async function openSearch() {
    expand(false);
    if (dialog.open) return;
    dialog.showModal();
    input.value = "";
    input.focus();
    if (!index) {
      matches.textContent = "Memuat artikel…";
      try {
        const response = await fetch(dialog.dataset.index);
        if (!response.ok) throw new Error(response.status);
        index = await response.json();
      } catch {
        matches.textContent =
          "Daftar artikel belum bisa dimuat. Coba buka pencarian lagi.";
        return;
      }
    }
    search();
  }
  get("#search").onclick = openSearch;
  dialog.querySelector("button").onclick = () => dialog.close();
  dialog.onclick = (event) => {
    if (event.target === dialog || event.target.closest("a")) dialog.close();
  };
  input.oninput = search;
  input.onkeydown = (event) => {
    if (event.key === "Enter") matches.querySelector("a")?.click();
  };
  document.addEventListener("keydown", (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      openSearch();
    }
    if (event.key === "Escape") expand(false);
  });
})();

const clearPreferences = document.querySelector("#clear-preferences");
if (clearPreferences) {
  clearPreferences.addEventListener("click", () => {
    if (
      !confirm("Hapus tema pilihan dan semua artikel tersimpan di browser ini?")
    )
      return;
    const status = document.querySelector("#preference-status");
    try {
      localStorage.removeItem("amatiran-saved");
      localStorage.removeItem("appearance");
      document.documentElement.classList.remove("dark");
      document
        .querySelector("#appearance-switcher")
        .setAttribute("aria-label", "Gunakan mode gelap");
      status.textContent = "Pilihan tema dan artikel tersimpan sudah dihapus.";
    } catch {
      status.textContent =
        "Periksa izin penyimpanan situs di pengaturan browser.";
    }
  });
}

const pipeTime = document.querySelector("#pipe-time");
if (pipeTime) {
  const diagram = pipeTime.closest("figure");
  const liters = new Intl.NumberFormat("id-ID");
  function updateTank() {
    const seconds = pipeTime.valueAsNumber;
    const excess = (11.5 - 10) * seconds;
    const stored = Math.min(3, excess);
    const spilled = excess - stored;
    diagram.querySelector("#pipe-level").setAttribute(
      "transform", `translate(0 ${(3 - stored) * 50})`,
    );
    diagram.querySelector("#pipe-spill").style.display = spilled ? "" : "none";
    diagram.querySelector("#pipe-second").textContent = `Detik ke-${seconds}`;
    pipeTime.setAttribute("aria-valuetext", `${seconds} detik`);
    diagram.querySelector("output").value =
      `Di bak ${liters.format(stored)} L · Total tumpah ${liters.format(spilled)} L`;
  }
  pipeTime.addEventListener("input", updateTank);
  updateTank();
  pipeTime.parentElement.hidden = false;
}

// Satu oktet IPv4. Nilai tiap sakelar mengikuti posisi bitnya.
for (const octet of document.querySelectorAll(".diagram .octet")) {
  const bits = [...octet.querySelectorAll("input")];
  const result = octet.querySelector("output");
  function updateOctet() {
    const binary = bits.map((bit) => (bit.checked ? "1" : "0")).join("");
    result.value = `${binary} = ${parseInt(binary, 2)}`;
  }
  octet.disabled = false;
  octet.addEventListener("change", updateOctet);
  updateOctet();
}
