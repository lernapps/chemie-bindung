// Builds a preview of every view without the app (vite + @vitejs/plugin-vue from node_modules), checks keyboard use,
// text fit and errors with Playwright and writes screenshots. Usage: node pruefen/vorschau.mjs <output folder>
import { mkdirSync, writeFileSync } from "node:fs";
import { createServer } from "vite";
import vue from "@vitejs/plugin-vue";
import { chromium } from "playwright";
import { BLOECKE } from "./texte.mjs";

const aus = process.argv[2];
if (!aus) throw new Error("output folder missing");
mkdirSync(aus, { recursive: true });
const wurzel = new URL("..", import.meta.url).pathname;
const seite = `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width">
<style>:root{--page-text:#0f172a;--page-muted:#475569;--page-background:#fff;--page-surface:#f8fafc;--page-border:#64748b;--page-accent:#1d4ed8;--page-on-accent:#fff}
@media(prefers-color-scheme:dark){:root{--page-text:#f8fafc;--page-muted:#94a3b8;--page-background:#0f172a;--page-surface:#1e293b;--page-border:#94a3b8;--page-accent:#60a5fa;--page-on-accent:#0b1120}}
body{margin:8px;font:16px system-ui;background:var(--page-background);color:var(--page-text)}
#app{display:grid;grid-template-columns:repeat(auto-fill,minmax(340px,1fr));gap:8px}</style>
<div id="app"></div><script type="module" src="/@id/virtual:start"></script>`;
const start = `import { createApp, h } from "vue";
import { BLOECKE, inSprache } from "/pruefen/texte.mjs";
const K = import.meta.glob("/components/*Anzeige.vue", { eager: true });
const sprache = new URLSearchParams(location.search).get("s") ?? "de";
document.documentElement.lang = sprache;
createApp({ render: () => BLOECKE.map((b) => h(K["/components/" + b.komponente + ".vue"].default,
  { "data-block": b.komponente + "-" + b.props.ansicht,
    ...Object.fromEntries(Object.entries(b.props).map(([k, v]) => [k, inSprache(v, sprache)])) })) }).mount("#app");`;

const server = await createServer({
  root: wurzel, configFile: false, logLevel: "error", cacheDir: `${aus}/.vite`,
  plugins: [vue(), {
    name: "vorschau",
    resolveId: (id) => (id === "virtual:start" ? "\0start.js" : undefined),
    load: (id) => (id === "\0start.js" ? start : undefined),
    configureServer: (s) => () => s.middlewares.use((_q, res) => { res.setHeader("content-type", "text/html"); res.end(seite); }),
  }],
  appType: "custom", server: { port: 0 },
});
await server.listen();
const url = server.resolvedUrls.local[0];
// PW_CHROMIUM: an installed browser where Playwright has none of its own
const browser = await chromium.launch({ executablePath: process.env.PW_CHROMIUM });
const funde = [];
for (const [sprache, breite, farbe] of [["de", 360, "light"], ["en", 360, "dark"], ["de", 1100, "dark"], ["en", 1100, "light"]]) {
  const page = await browser.newPage({ viewport: { width: breite, height: 800 }, colorScheme: farbe, reducedMotion: "reduce" });
  page.on("console", (m) => ["error", "warning"].includes(m.type()) && funde.push(m.text()));
  page.on("pageerror", (e) => funde.push(e.message));
  await page.goto(`${url}?s=${sprache}`, { waitUntil: "networkidle" });
  const pruefe = async (stand) => {
    funde.push(...await page.evaluate((stand) => {
      const f = [];
      if (document.documentElement.scrollWidth > innerWidth) f.push(`${stand}: page scrolls sideways`);
      for (const knopf of document.querySelectorAll("button")) {
        const r = knopf.getBoundingClientRect();
        if (r.width < 44 || r.height < 44) f.push(`${stand}: small button ${knopf.textContent}`);
      }
      for (const svg of document.querySelectorAll("svg")) {
        const s = svg.getBoundingClientRect();
        for (const e of svg.querySelectorAll("circle, text, line, rect")) {
          const r = e.getBoundingClientRect();
          if (r.width && (r.left < s.left - 1 || r.right > s.right + 1 || r.top < s.top - 1 || r.bottom > s.bottom + 1)) {
            f.push(`${stand}: outside picture in ${svg.getAttribute("aria-label")}`);
            break;
          }
        }
      }
      return f;
    }, `${sprache} ${breite} ${stand}`));
    await page.screenshot({ path: `${aus}/${sprache}-${breite}-${farbe}-${stand}.png`, fullPage: true });
  };
  const raum = page.locator(".molekuel-raum").first();
  const anfang = await raum.innerHTML();
  await pruefe("0");
  // keyboard only: Enter on each "next" button, step by step
  for (const stand of ["1", "2"]) {
    for (const knopf of await page.locator(".baukasten-weiter").all()) {
      if ((await knopf.getAttribute("aria-disabled")) === "true") continue;
      await knopf.focus();
      await page.keyboard.press("Enter");
    }
    await page.waitForTimeout(100);
    await pruefe(stand);
  }
  const vorher = await raum.innerHTML();
  await raum.focus();
  await page.keyboard.press("ArrowRight");
  if ((await raum.innerHTML()) === vorher) funde.push("arrow key does not turn");
  for (const zurueck of await page.locator(".baukasten-knoepfe button:last-of-type").all()) {
    await zurueck.focus();
    await page.keyboard.press("Space");
  }
  if ((await raum.innerHTML()) !== anfang) funde.push("reset does not restore the turnable view");
  await page.close();
}
await browser.close();
await server.close();
writeFileSync(`${aus}/funde.txt`, funde.join("\n"));
console.log(funde.length ? [...new Set(funde)].slice(0, 20).join("\n") : "no findings");
