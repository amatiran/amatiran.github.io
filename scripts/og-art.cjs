// Regenerate the reusable backgrounds when cover artwork changes.
const { chromium } = require("playwright-core");
const fs = require("node:fs");
const sprite = fs.readFileSync("assets/illustrations.svg", "utf8");
const font = fs.readFileSync("assets/og/jakarta.ttf").toString("base64");
async function main() {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    const p = await browser.newPage({ viewport: { width: 1200, height: 630 } });
    await p.setContent(`<style>
      @font-face {font-family:Jakarta;src:url(data:font/ttf;base64,${font});font-weight:800}
      body{margin:0;color:#122238;font:800 46px Jakarta;letter-spacing:-2px;
        background:radial-gradient(circle at 92% 52%,#adf3de,transparent 44%),linear-gradient(115deg,#f9fcff,#edf5ff)}
      header,footer{position:absolute;display:flex;align-items:center}
      header{top:47px;left:50px} b{color:#087965}
      footer{left:72px;bottom:58px;font-size:28px;letter-spacing:-.7px;color:#087965}
      footer:before{content:"";width:50px;height:7px;background:#0eaa91;border-radius:8px;margin-right:16px}
      main{position:absolute;right:0;width:480px;height:630px;background:radial-gradient(#1d546c29 2px,transparent 2px) 0 0/28px 28px}
      main:before{content:"";position:absolute;inset:114px 38px;border-radius:50%;background:#ffffffb8;box-shadow:0 18px 56px #0a685819}
      main svg{position:absolute;inset:0;margin:auto;filter:drop-shadow(0 12px 5px #16324619)}
    </style>${sprite}
    <header><svg width="96" height="84" viewBox="0 0 120 110"><use href="#bot"/></svg>Amatiran<b>.</b></header>
    <main><svg width="508" height="320" viewBox="0 0 344 190"><use id="art"/></svg></main>
    <footer>amatiran.net</footer>`);
    await p.evaluate(() => document.fonts.ready);
    for (const id of [
      "campic",
      "dns",
      "docs",
      "keypic",
      "linkpic",
      "routerpic",
      "searchpic",
      "serverpic",
      "webpic",
    ]) {
      await p.evaluate((id) => {
        if (!document.getElementById(id)) throw Error(id);
        document.getElementById("art").setAttribute("href", "#" + id);
      }, id);
      await p.screenshot({ path: "assets/og/" + id + ".png" });
    }
  } finally {
    await browser.close();
  }
}
main();
