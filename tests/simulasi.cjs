const assert = require("node:assert/strict"),
  fs = require("node:fs"),
  { chromium } = require("playwright-core");
(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    const page = await browser.newPage({
      viewport: { width: 360, height: 820 },
    });
    const errors = [];
    let tested = 0;
    page.on("pageerror", (e) => errors.push(e.message));
    await page.route("**/*", (route) => {
      const url = new URL(route.request().url());
      const f =
        "public" +
        url.pathname +
        (url.pathname.endsWith("/") ? "index.html" : "");
      return url.hostname === "amatiran.net" && fs.existsSync(f)
        ? route.fulfill({ path: f })
        : route.abort();
    });
    const articles = JSON.parse(fs.readFileSync("public/index.json", "utf8"));
    for (const { url } of articles) {
      const html = fs.readFileSync("public" + url + "index.html", "utf8");
      if (html.includes("pipe-reset")) {
        await page.goto("https://amatiran.net" + url);
        for (const pipe of await page
          .locator("figure:has(.pipe-reset)")
          .all()) {
          await pipe.locator(".pipe-toggle:not(.pipe-reset)").click();
          assert.equal(
            await pipe.evaluate((el) => el.classList.contains("flowing")),
            false,
          );
          await pipe.locator(".pipe-reset").click();
          assert.equal(
            await pipe.evaluate((el) => el.classList.contains("flowing")),
            true,
          );
        }
      }
      if (!html.includes("data-lab=")) continue;
      await page.setViewportSize({ width: 360, height: 820 });
      await page.emulateMedia({ reducedMotion: "no-preference" });
      await page.goto("https://amatiran.net" + url);
      const figures = page.locator("[data-lab]");
      assert(await figures.count());
      for (const fig of await figures.all()) {
        tested++;
        const id = await fig.getAttribute("data-lab");
        assert.equal(await page.locator("#ilustrasi-" + id).count(), 1);
        await fig.scrollIntoViewIfNeeded();
        assert(await fig.locator(".lab-ui").isVisible(), id + errors.join());
        const click = (k) => fig.locator(".lab-" + k).click();
        const read = () => fig.innerText();
        const input = fig.locator("input").first();
        if (await fig.locator(".lab-play").count()) {
          assert.equal(await fig.locator(".lab-play").innerText(), "Jeda");
          if (id === "dns") {
            await page.waitForFunction(() =>
              document.querySelector(".lab-note").innerText.startsWith("2 /"),
            );
            await click("reset");
          }
          await click("play");
          const first = await read();
          await click("next");
          assert.notEqual(await read(), first);
          await click("reset");
          await click("play");
          assert.equal(await read(), first);
        }
        if (id === "cache") {
          await input.fill("60");
          assert.match(await read(), /200 OK/);
          await fig.locator("input[type=checkbox]").uncheck();
          assert.match(await read(), /304/);
        }
        if (id === "subnet") {
          await input.fill("24");
          assert.match(await read(), /satu jaringan/);
          await input.fill("28");
          assert.match(await read(), /16 blok/);
        }
        if (id === "indeks") {
          await input.fill("kopi sendok timbangan");
          assert.equal(await fig.locator(".hit").count(), 1);
        }
        if (id === "skrip") await input.fill("9");
        if (id === "jitter") await fig.locator("select").selectOption("80");
        for (const dark of [false, true]) {
          await page.evaluate(
            (d) => document.documentElement.classList.toggle("dark", d),
            dark,
          );
          if (id === "grupdad" || id === "dad") {
            await page.emulateMedia({ reducedMotion: "reduce" });
            for (const width of [360, 1280]) {
              await page.setViewportSize({ width, height: 820 });
              const select = fig.locator("select");
              await select.press("Home");
              if (id === "grupdad") {
                assert.match(await read(), /ff02::1:ff00:42. Alamat printer sama/);
                await select.press("ArrowDown");
                assert.match(await read(), /ff02::1:ff00:42. Grup sama/);
                await select.press("ArrowDown");
                assert.match(await read(), /ff02::1:ff00:43/);
              } else {
                for (const same of [true, false]) {
                  if (!same) await select.press("ArrowDown");
                  await fig.locator(".lab-reset").press("Enter");
                  const next = () => fig.locator(".lab-next").press("Enter");
                  const msg = fig.locator(".dad-msg");
                  assert.match(await read(), /1 \/ 4/);
                  await next();
                  assert.match(await read(), /Target NS adalah 2001:db8:7::42/);
                  assert.equal(await msg.getAttribute("transform"), "translate(333 0)");
                  await next();
                  if (same) {
                    assert.equal(await msg.getAttribute("transform"), "translate(127 0)");
                    assert.match(await read(), /NA ke semua · ff02::1/);
                  } else {
                    assert.equal(await msg.count(), 0);
                    assert.match(await read(), /tanpa balasan/);
                  }
                  await next();
                  assert.match(await read(), same ? /batal dipakai/ : /Laptop memakai 2001:db8:7::42/);
                }
              }
              assert(await fig.evaluate((el) => el.scrollWidth <= el.clientWidth + 1));
            }
          }
          if (id === "dns64" || id === "nat64") {
            await page.emulateMedia({ reducedMotion: "reduce" });
            for (const width of [360, 1280]) {
              await page.setViewportSize({ width, height: 820 });
              if (id === "dns64") {
                const records = fig.locator("select");
                await records.press("Home");
                assert.match(await read(), /AAAA sintetis/);
                await records.press("ArrowDown");
                assert.match(await read(), /IPv6 asli/);
                assert.doesNotMatch(await read(), /c000:221/);
              } else {
                await fig.locator(".lab-reset").press("Enter");
                const phone = "[2001:db8:1::5]:51000", target = "[2001:db8:64::c000:221]:443";
                const gateway = "203.0.113.9:40001", server = "192.0.2.33:443";
                for (const [src, dst, x] of [[phone,target,168],[gateway,server,343],[server,gateway,292],[target,phone,117]]) {
                  const labels = await fig.locator("svg text").allTextContents();
                  assert.deepEqual(labels.slice(-4), ["Asal", src, "Tujuan", dst]);
                  assert.equal(await fig.locator("[data-packet]").getAttribute("transform"), `translate(${x} 69)`);
                  await fig.locator(".lab-next").press("Enter");
                }
              }
              assert(await fig.evaluate((el) => el.scrollWidth <= el.clientWidth + 1));
            }
          }
          if (id === "rute") {
            await page.emulateMedia({ reducedMotion: "reduce" });
            for (const width of [1280, 360]) {
              await page.setViewportSize({ width, height: 820 });
              const target = fig.locator("select");
              for (const active of [true, false]) {
                if (await input.isChecked() !== active) await input.press("Space");
                await target.press("Home");
                for (const winner of [active ? 2 : 1, 1, 0]) {
                  const labels = await fig.locator("svg text").allTextContents();
                  assert.equal(labels[3 + winner * 3], "Dipilih");
                  assert.equal(labels.filter((s) => s === "Cocok").length, winner);
                  if (!active) assert.equal(labels[9], "Nonaktif");
                  assert((await fig.locator(".lab-note").innerText()).includes(["::/0", "/48", "/64"][winner]));
                  assert(await fig.evaluate((el) => el.scrollWidth <= el.clientWidth + 1));
                  await target.press("ArrowDown");
                }
              }
            }
          }
          if (id === "mtu") {
            await page.emulateMedia({ reducedMotion: "reduce" });
            for (const width of [1280, 360]) {
              await page.setViewportSize({ width, height: 820 });
              await fig.locator(".lab-reset").press("Enter");
              assert.equal(await fig.locator(".lab-play").innerText(), "Putar");
              for (const blocked of [false, true]) {
                await fig.locator("select").selectOption({ index: Number(blocked) });
                const steps = blocked
                  ? ["1.500 byte → router", "Paket dibuang", "Firewall", "Kirim ulang", "kembali dibuang"]
                  : ["1.500 byte → router", "Paket dibuang", "Packet Too Big → laptop", "mengemas ulang", "Paket A", "Paket B"];
                for (const [i, label] of steps.entries()) {
                  if (i) await fig.locator(".lab-next").press("Enter");
                  assert((await fig.locator("svg").textContent()).includes(label));
                  const packets = await fig.locator("[data-packet]").evaluateAll(nodes =>
                    nodes.filter(n=>getComputedStyle(n).opacity !== "0").map(n => [
                      Number(n.dataset.packet), n.transform.baseVal[0].matrix.e,
                      Math.round(n.querySelector("rect").height.baseVal.value * 100)
                    ]));
                  const expected = blocked
                    ? [[[1500,230]],[],[],[[1500,230]],[]]
                    : [[[1500,230]],[],[],[[1400,110],[160,44]],[[1400,416],[160,44]],[[160,416]]];
                  assert.deepEqual(packets,expected[i].map(([bytes,x])=>[bytes,x,bytes*8]));
                  if (i===2) assert.equal(await fig.locator("[data-reply]").getAttribute("cx"),blocked?"158":"44");
                  if (i===1 || (blocked && i===4)) assert(await fig.locator("[data-drop]").isVisible());
                  if (process.env.SHOTS && width===360)
                    await fig.screenshot({path:process.env.SHOTS+"/mtu-"+Number(dark)+Number(blocked)+i+".png"});
                  assert(await fig.evaluate(el => el.scrollWidth <= el.clientWidth + 1));
                }
              }
            }
          }
          if (id === "balapip") {
            const select = fig.locator("select");
            await page.emulateMedia({ reducedMotion: "reduce" });
            for (const width of [1280, 360]) {
              await page.setViewportSize({ width, height: 820 });
              await fig.locator(".lab-reset").press("Enter");
              assert.equal(await fig.locator(".lab-play").innerText(), "Putar");
              await select.press("Home");
              for (const [delay, end, v6, v4] of [
                [500, 310, "Dibatalkan", "Tersambung"],
                [280, 280, "Tersambung", "Dibatalkan"],
                [80, 80, "Tersambung", "Tidak dicoba"],
              ]) {
                if (delay !== 500) await select.press("ArrowDown");
                for (const time of [0, delay === 80 ? 40 : 250, end]) {
                  const labels = await fig.locator(".lab-stage text").allTextContents();
                  assert.equal(labels[0], "Waktu sejak mulai · " + time + " ms");
                  assert.equal(labels[1], "IPv6 · " + delay + " ms");
                  assert.equal(labels[2], time === end ? v6 : "Mencoba");
                  assert.equal(labels[4], time === end ? v4 : time === 250 ? "Mencoba" : "Menunggu");
                  assert.equal(await fig.locator("circle").last().getAttribute("cx"), String(40 + time * 1.2));
                  assert.equal(await fig.locator("rect").count(), time >= 250 ? 2 : 1);
                  if (time !== end) await fig.locator(".lab-next").press("Enter");
                }
              }
              for (const el of [fig, page.locator("#ilustrasi-dua-alamat-toko")]) {
                assert(await el.evaluate(e => e.scrollWidth <= e.clientWidth + 1 &&
                  [...e.querySelectorAll("svg text")].every(t => {
                    const b = t.getBBox();
                    return b.x >= 0 && b.x + b.width <= 460;
                  })));
              }
            }
          }
          if (id === "umuripv6") {
            for (const width of [360, 1280]) {
              await page.setViewportSize({ width, height: 820 });
              await page.emulateMedia({ reducedMotion: "reduce" });
              await fig.locator(".lab-reset").press("Enter");
              assert.equal(await fig.locator(".lab-play").innerText(), "Putar");
              for (const [time, p, v, old, fresh] of [
                ["09.50", 10, 70, "A", "A"],
                ["10.00", 0, 60, "A", "B"],
                ["11.00", 0, 0, "terputus", "B"],
              ]) {
                const labels = await fig.locator(".lab-stage text").allTextContents();
                assert(labels[0].startsWith(time));
                assert.equal(labels[2], p + " menit");
                assert.equal(labels[4], v + " menit");
                assert.equal(labels[5], "Unduhan lama · " + old);
                assert.equal(labels[6], "Koneksi baru · " + fresh);
                await fig.locator(".lab-next").press("Enter");
              }
              for (const diagram of [fig, page.locator("#ilustrasi-pasangan-ipv6")]) {
                assert(await diagram.evaluate(el => el.scrollWidth <= el.clientWidth + 1 &&
                  [...el.querySelectorAll("svg text")].every(t => {
                    const b = t.getBBox();
                    return b.x >= 0 && b.x + b.width <= 460;
                  })));
              }
            }
          }
          if (id === "delegasi") {
            const select = fig.locator("select");
            for (const width of [1280, 360]) {
              await page.setViewportSize({ width, height: 820 });
              await page.emulateMedia({ reducedMotion: width === 360 ? "reduce" : "no-preference" });
              await select.press("Home");
              for (const [count, end, left] of [[256,"abff","253"], [16,"ab0f","13"], [1,"ab00","tidak ada"]]) {
                if (count !== 256) await select.press("ArrowDown");
                const stage = await fig.locator(".lab-stage").textContent();
                assert(stage.includes(count + " jaringan /64") && stage.includes(end + "::/64"));
                assert((await read()).includes(left));
                assert(await fig.evaluate(el => el.scrollWidth <= el.clientWidth + 1));
              }
            }
            await page.emulateMedia({ reducedMotion: "no-preference" });
          }
          if (id === "zona") {
            const select = fig.locator("select");
            for (const width of [1280, 360]) {
              await page.setViewportSize({ width, height: 820 });
              await page.emulateMedia({ reducedMotion: width === 360 ? "reduce" : "no-preference" });
              await select.press("Home");
              assert.match(await read(), /%12 memilih Wi-Fi di laptop\. Di link ini, fe80::1 milik router/);
              await select.press("ArrowDown");
              assert.match(await read(), /%7 memilih Ethernet di laptop\. Di link ini, fe80::1 milik kamera/);
              assert(await fig.evaluate((el) => el.scrollWidth <= el.clientWidth + 1));
            }
            await page.emulateMedia({ reducedMotion: "no-preference" });
          }
          if (id === "relatif") {
            const [base, src] = await fig.locator("select").all();
            await page.emulateMedia({ reducedMotion: "reduce" });
            for (const width of [1280, 360]) {
              await page.setViewportSize({ width, height: 820 });
              await base.press("Home");
              for (const folder of ["/album/", "/album/bali/"]) {
                if (folder === "/album/bali/") await base.press("ArrowDown");
                await src.press("Home");
                for (const [i, path] of [folder, folder === "/album/" ? "/" : "/album/", "/"].entries()) {
                  if (i) await src.press("ArrowDown");
                  const labels = await fig.locator(".lab-stage text").allTextContents();
                  assert.equal(labels[2], folder);
                  assert.equal(labels[5], path + "laut.jpg");
                  assert.equal(labels[6].slice(0, 3), path === "/album/bali/" ? "200" : "404");
                  assert(await fig.evaluate(el => el.scrollWidth <= el.clientWidth + 1));
                }
              }
            }
            await page.emulateMedia({ reducedMotion: "no-preference" });
          }
          if (id === "ipv6") {
            const select = fig.locator("select");
            for (const width of [1280, 360]) {
              await page.setViewportSize({ width, height: 820 });
              await select.press("Home");
              for (const [n, tail] of [
                "0000:0000:0000:0000:0000:0042",
                "0007:0000:0000:0000:0000:0042",
                "0000:0000:0007:0000:0000:0042",
                "0000:0007:0000:0000:0000:0042",
              ].entries()) {
                if (n) await select.press("ArrowDown");
                assert((await read()).includes("2001:0db8:" + tail));
                assert.equal(await fig.getByText("dari ::", { exact: true }).count(), [5, 4, 2, 3][n]);
                assert(await fig.evaluate((el) => el.scrollWidth <= el.clientWidth + 1));
              }
            }
          }
          if (process.env.SHOTS)
            await fig.screenshot({
              path: process.env.SHOTS + "/" + id + Number(dark) + ".png",
            });
          if (await fig.locator(".lab-next").count()) {
            const count = Number(
              (await fig.locator(".lab-note").innerText()).split(" ")[2],
            );
            for (let n = 0; n < count; n++) {
              const flows = {
                nat: ["0", "1", "0", "1", "1", "1", "0", "0"],
                cgnat: ["0", "1", "0", "1", "0", "0", "1", "1"],
                stun: ["0", "0", "0", "1", "0", "1", "01", "0"],
              };
              if (flows[id]) {
                const packets = await fig
                  .locator("[data-flow]")
                  .evaluateAll((nodes) =>
                    nodes.map((node) => [
                      node.dataset.flow,
                      node.firstElementChild.localName,
                      getComputedStyle(node).fill,
                    ]),
                  );
                assert.equal(packets.map((p) => p[0]).join(""), flows[id][n]);
                for (const [flow, shape] of packets)
                  assert.equal(shape, flow === "0" ? "circle" : "rect");
                if (packets.length === 2)
                  assert.notEqual(packets[0][2], packets[1][2]);
              }
              if (
                process.env.SHOTS &&
                dark &&
                ((id === "nat" && n === 4) || (id === "stun" && n === 6))
              ) {
                await fig.screenshot({
                  path: process.env.SHOTS + "/" + id + "-return.png",
                });
              }
              const bad = await fig.evaluate((el) =>
                Array.from(el.querySelectorAll("svg text"))
                  .filter((t) => {
                    const b = t.getBoundingClientRect();
                    const bounds = t.ownerSVGElement.getBoundingClientRect();
                    return b.left < bounds.left - 1 || b.right > bounds.right + 1;
                  })
                  .map((t) => t.textContent),
              );
              assert.deepEqual(bad, [], id + " " + bad);
              await fig.locator(".lab-next").evaluate((el) => el.click());
            }
          }
          assert(
            await fig.evaluate((el) => el.scrollWidth <= el.clientWidth + 1),
            id,
          );
        }
        await page.setViewportSize({ width: 1280, height: 900 });
        assert(
          await fig.evaluate((el) => el.scrollWidth <= el.clientWidth + 1),
          id,
        );
        await page.emulateMedia({ reducedMotion: "reduce" });
        if (await fig.locator(".lab-play").count()) {
          await page.waitForFunction(
            (id) =>
              document.querySelector("#ilustrasi-" + id + " .lab-play")
                .textContent === "Putar",
            id,
          );
          await fig.locator(".lab-next").focus();
          const previous = await read();
          await page.keyboard.press("Enter");
          assert.notEqual(await read(), previous);
        }
        await page.emulateMedia({ reducedMotion: "no-preference" });
        console.log(id, "OK");
      }
    }
    assert(tested > 0);
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
})();
