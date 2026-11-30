// Baut die ganze Seite in allen Sprachen. Ohne Abhängigkeiten, nur Node (>= 18):
//
//   node _tools/build.mjs
//
// Erzeugt:
//   stories/<ort>/index.html          englische Story-Seiten (eine pro Eintrag in places.js)
//   de/, bg/, zh/                     dieselben Seiten übersetzt (Startseite, Journal, Datenschutz, Stories)
//   i18n/<sprache>.js, .ui.js         Übersetzungen für die Skripte im Browser
//   sitemap.xml
// Übersetzungen stehen in _i18n/<sprache>.js. Fehlt dort eine Story, erscheint sie auf Englisch
// (das Skript meldet das). index.html, journal.html und privacy.html sind die englischen Quellen.
//
// Nach jeder Änderung an places.js, profile.js, _i18n/ oder den Seiten ausführen und alles mit committen.
// Die Ordner _tools und _i18n werden von GitHub Pages (Jekyll) nicht veröffentlicht.

import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { cruisePageFactory } from "./cruise.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://ayadraganova.pink";
const V = "20261209"; // Versionsstempel für style.css, site.js und i18n-Dateien
const require = createRequire(import.meta.url);
const d3 = require(path.join(ROOT, "vendor/d3.v7.min.js"));
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
const write = (f, s) => { fs.mkdirSync(path.dirname(path.join(ROOT, f)), { recursive: true }); fs.writeFileSync(path.join(ROOT, f), s); };

/* ---------- Daten laden (die Dateien sind für den Browser geschrieben) ---------- */
const ctx = { window: {} };
vm.createContext(ctx);
for (const f of ["places.js", "profile.js", "vehicles.js", "data/world.js"]) vm.runInContext(read(f), ctx, { filename: f });
// Kopie über JSON, damit die Objekte aus dem vm-Kontext sich wie normale Objekte verhalten
const RAW = JSON.parse(vm.runInContext("JSON.stringify({ places, profile })", ctx));
const profile = RAW.profile;
const TOPO = JSON.parse(vm.runInContext("JSON.stringify(window.WORLD_TOPO)", ctx));
const VEHICLES = JSON.parse(vm.runInContext("JSON.stringify(window.VEHICLES)", ctx));

/* ---------- Helfer ---------- */
const esc = (s = "") =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const slugify = (s) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const fmtCoord = (lat, lng) =>
  `${Math.abs(lat).toFixed(2)}° ${lat >= 0 ? "N" : "S"} · ${Math.abs(lng).toFixed(2)}° ${lng >= 0 ? "E" : "W"}`;
// Text kürzen; ohne Leerzeichen (Chinesisch) wird hart geschnitten
const clip = (s, n) => {
  if (s.length <= n) return s;
  const cut = s.lastIndexOf(" ", n - 1);
  return (cut > n * 0.6 ? s.slice(0, cut) : s.slice(0, n - 1)).replace(/[,;:.，。、\s]+$/, "") + "…";
};
const json = (o) => JSON.stringify(o).replace(/</g, "\\u003c");
const fmt = (s, v) => (v ? String(s).replace(/\{(\w+)\}/g, (m, k) => (v[k] != null ? v[k] : m)) : String(s));

const MARKERS = {
  heart: '<path d="M12 20.5s-7.6-4.6-9.6-9.3C.9 7.7 3.1 4 6.8 4c2.2 0 3.7 1.2 5.2 3 1.5-1.8 3-3 5.2-3 3.7 0 5.9 3.7 4.4 7.2-2 4.7-9.6 9.3-9.6 9.3z"/>',
  home: '<path d="M2.8 11.2 12 3.6l9.2 7.6c.4.3.1.9-.4.9H19.5V20a1 1 0 0 1-1 1h-4v-6h-5v6h-4a1 1 0 0 1-1-1v-7.9H3.2c-.5 0-.8-.6-.4-.9z"/>',
  ship: '<path d="M2.5 13.5h19l-2.7 5a2 2 0 0 1-1.8 1H7a2 2 0 0 1-1.8-1zM5.5 12.5v-2.8a1 1 0 0 1 1-1h11a1 1 0 0 1 1 1v2.8zM9.5 7.7V5.2a1 1 0 0 1 1-1h3.5v3.5z"/>',
  car: '<path d="M2.5 16.5v-4c0-1 .6-1.8 1.6-2.1l1.9-.5 2.1-3.7A2 2 0 0 1 9.8 5h4.4a2 2 0 0 1 1.7 1.2l2.1 3.7 1.9.5c1 .3 1.6 1.1 1.6 2.1v4z"/><circle cx="7.3" cy="17.6" r="2.4"/><circle cx="16.7" cy="17.6" r="2.4"/>',
  bus: '<path fill-rule="evenodd" d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5V17a1 1 0 0 1-1 1h-1.2a2.3 2.3 0 0 1-4.6 0h-2.4a2.3 2.3 0 0 1-4.6 0H5a1 1 0 0 1-1-1zM6.5 6v5h11V6z"/>'
};
const ICONS = {
  instagram: '<rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.6" cy="6.4" r=".7" fill="currentColor" stroke="none"/>',
  mail: '<rect x="2.5" y="4.5" width="19" height="15" rx="2.5"/><path d="m3 6.5 9 6.5 9-6.5"/>'
};
const icon = (n) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]}</svg>`;

/* ---------- Sprachen ---------- */
const EN = { lang: "en", locale: "en_US", label: "English", short: "EN", ui: {}, pages: [], places: {}, profile: null };
const LANGS = [EN, ...["de", "bg", "zh"].map((l) => vm.runInNewContext(read(`_i18n/${l}.js`), {}, { filename: `_i18n/${l}.js` }))];
for (const L of LANGS) {
  L.htmlLang = L.htmlLang || L.lang;
  L.base = L.lang === "en" ? "/" : `/${L.lang}/`;
  L.dir = L.lang === "en" ? "" : `${L.lang}/`;
  L.t = (s, v) => fmt(Object.prototype.hasOwnProperty.call(L.ui, s) ? L.ui[s] : s, v);
}

// Übersetzungen auf eine Kopie von places anwenden (dieselbe Logik läuft im Browser, siehe runtime unten)
function localize(raw, L) {
  const ps = JSON.parse(JSON.stringify(raw));
  const missing = [];
  for (const p of ps) {
    p.slug = slugify(p.name);
    (p.stops || []).forEach((s) => { s.slug = slugify(s.name); });
    if (L.lang === "en") continue;
    const tr = L.places[p.slug];
    if (!tr) { missing.push(p.slug); continue; }
    for (const k of ["name", "country", "title", "seoTitle", "text", "date"]) if (tr[k]) p[k] = tr[k];
    if (tr.recommend) p.recommend = tr.recommend;
    if (tr.foods) p.foods = tr.foods.map(([name, note]) => ({ name, note }));
    for (const s of p.stops || []) {
      const ts = tr.stops && tr.stops[s.slug];
      if (!ts) { missing.push(`${p.slug}/${s.slug}`); continue; }
      for (const k of ["name", "country", "text"]) if (ts[k]) s[k] = ts[k];
      if (ts.recommend) s.recommend = ts.recommend;
      if (ts.foods) s.foods = ts.foods.map(([name, note]) => ({ name, note }));
    }
  }
  if (missing.length) console.warn(`[${L.lang}] noch nicht übersetzt (erscheint auf Englisch): ${missing.join(", ")}`);
  return ps;
}

/* ---------- Weltkarte: TopoJSON dekodieren, Land zum Ort finden ---------- */
function topoFeatures(topo, object) {
  const [sx, sy] = topo.transform.scale, [tx, ty] = topo.transform.translate;
  const arcs = topo.arcs.map((arc) => { let x = 0, y = 0; return arc.map(([dx, dy]) => { x += dx; y += dy; return [x * sx + tx, y * sy + ty]; }); });
  const ring = (ids) => { const pts = []; ids.forEach((i, n) => { const a = i < 0 ? arcs[~i].slice().reverse() : arcs[i]; pts.push(...(n ? a.slice(1) : a)); }); return pts; };
  return object.geometries.map((g) => ({
    type: "Feature", id: g.id, properties: g.properties || {},
    geometry: g.type === "Polygon" ? { type: "Polygon", coordinates: g.arcs.map(ring) }
      : g.type === "MultiPolygon" ? { type: "MultiPolygon", coordinates: g.arcs.map((p) => p.map(ring)) } : null
  })).filter((f) => f.geometry && f.id !== "010");
}
const world = topoFeatures(TOPO, TOPO.objects.countries);
const findCountry = (lng, lat) => {
  const offsets = [[0, 0], [.3, 0], [-.3, 0], [0, .3], [0, -.3], [.8, 0], [-.8, 0], [0, .8], [0, -.8], [1.5, 1.5], [-1.5, -1.5], [1.5, -1.5], [-1.5, 1.5]];
  for (const [dx, dy] of offsets) {
    const hit = world.find((f) => d3.geoContains(f, [lng + dx, lat + dy]));
    if (hit) return hit;
  }
  return null;
};

// Teil eines Landes, in dem der Ort liegt (Frankreich ohne Französisch-Guayana usw.)
function partAround(f, p) {
  if (!f || f.geometry.type !== "MultiPolygon") return f;
  const parts = f.geometry.coordinates.map((c) => ({ type: "Feature", geometry: { type: "Polygon", coordinates: c } }));
  return parts.find((g) => d3.geoContains(g, [p.lng, p.lat]))
    || parts.sort((a, b) => d3.geoDistance(d3.geoCentroid(a), [p.lng, p.lat]) - d3.geoDistance(d3.geoCentroid(b), [p.lng, p.lat]))[0];
}

// Punkte, die nach der Projektion näher als minDist Pixel beieinander liegen, weglassen (kleinere SVGs)
const thin = (projection, minDist) => ({
  stream(out) {
    let last = null;
    const s = {
      point(x, y) { if (!last || Math.abs(x - last[0]) + Math.abs(y - last[1]) >= minDist) { out.point(x, y); last = [x, y]; } },
      lineStart() { last = null; out.lineStart(); },
      lineEnd() { out.lineEnd(); },
      polygonStart() { out.polygonStart(); },
      polygonEnd() { out.polygonEnd(); },
      sphere() { out.sphere(); }
    };
    return projection.stream(s);
  }
});

// Kleine Lagekarte als SVG: das Land in Pink, Nachbarn grau, der Ort als Pin
const locatorCache = new Map();
function locatorSvg(p) {
  const key = `${p.lat},${p.lng}`;
  if (locatorCache.has(key)) return locatorCache.get(key);
  const W = 640, H = 300;
  const f = findCountry(p.lng, p.lat);
  const part = partAround(f, p);
  let [[x0, y0], [x1, y1]] = part ? d3.geoBounds(part) : [[p.lng - 6, p.lat - 4], [p.lng + 6, p.lat + 4]];
  if (x1 < x0 || x1 - x0 > 60) { x0 = p.lng - 20; x1 = p.lng + 20; } // über die Datumsgrenze oder riesig
  if (y1 - y0 > 35) { y0 = p.lat - 15; y1 = p.lat + 15; }
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  const spanX = Math.max(x1 - x0, 12) * 1.7, spanY = Math.max(y1 - y0, 7) * 1.7;
  const box = { type: "MultiPoint", coordinates: [[cx - spanX / 2, cy - spanY / 2], [cx + spanX / 2, cy + spanY / 2]] };
  const projection = d3.geoMercator().fitExtent([[12, 12], [W - 12, H - 12]], box).clipExtent([[-4, -4], [W + 4, H + 4]]);
  const geo = d3.geoPath(thin(projection, 1.5)).digits(0);
  const [w0, w1] = [cx - spanX, cx + spanX], [h0, h1] = [cy - spanY, cy + spanY];
  const near = world.filter((g) => {
    const [[a, b], [c, d]] = d3.geoBounds(g);
    return c >= w0 && a <= w1 && d >= h0 && b <= h1;
  });
  const [px, py] = projection([p.lng, p.lat]);
  const paths = near
    .map((g) => ({ cls: f && g.id === f.id ? "here" : "land", d: geo(g) }))
    .filter((x) => x.d && !x.d.includes("NaN"));
  const out = { W, H, px, py, paths };
  locatorCache.set(key, out);
  return out;
}
function locator(p, L) {
  const { W, H, px, py, paths } = locatorSvg(p);
  return `
      <figure class="story-map">
        <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(L.t("Map: {place}", { place: `${p.name}, ${p.country}` }))}">
          ${paths.map((x) => `<path class="${x.cls}" d="${x.d}"/>`).join("")}
          <circle class="pin-halo" cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="12"/>
          <circle class="pin-dot" cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="6"/>
        </svg>
        <figcaption class="mono"><span>${fmtCoord(p.lat, p.lng)}</span><a href="${L.base}#${p.slug}">${esc(L.t("Open on the big map →"))}</a></figcaption>
      </figure>`;
}

/* ---------- Bausteine ---------- */
const insta = (profile.socials || []).find((s) => s.network === "instagram" && s.url);
const instaUrl = (u) => {
  const m = String(u).match(/^https?:\/\/(?:www\.)?instagram\.com\/(?:[\w.]+\/)?(p|reel|reels|tv)\/([\w-]+)/i);
  return m ? `https://www.instagram.com/${m[1].toLowerCase() === "reels" ? "reel" : m[1].toLowerCase()}/${m[2]}/` : null;
};
const distance = (a, b) => d3.geoDistance([a.lng, a.lat], [b.lng, b.lat]);

function prepare(ps, L) {
  ps.forEach((p, i) => {
    p.index = i;
    p.paragraphs = (p.text || "").split(/\n\n+/).filter(Boolean);
    p.stops = (p.stops || []).map((st) => ({
      ...st,
      // Foto automatisch: images/stops/<reise>/<stopp>.jpg (auch .jpeg, .png, .webp), wenn kein image gesetzt ist
      image: st.image || ["jpg", "jpeg", "png", "webp"].map((ext) => `images/stops/${p.slug}/${st.slug}.${ext}`).find((f) => fs.existsSync(path.join(ROOT, f))) || "",
      paragraphs: (st.text || "").split(/\n\n+/).filter(Boolean),
      insta: (st.instagram || []).map((u) => instaUrl(typeof u === "string" ? u : u.url)).filter(Boolean)
    }));
    const own = (p.instagram || []).map((x) => (typeof x === "string" ? { url: x } : x));
    const fromStops = p.stops.flatMap((st) => st.insta.map((url) => ({ url, place: st.name, year: st.year })));
    p.insta = [...own, ...fromStops].map((x) => ({ ...x, url: instaUrl(x.url) })).filter((x) => x.url);
    const where = p.country && p.country !== p.name && p.country.length <= 22 ? `${p.name}, ${p.country}` : p.name;
    p.seoTitle = p.seoTitle || L.t("{where}: Travel Tips & Top 3 Foods – Aya Draganova", { where });
    p.description = clip(p.paragraphs[0] || p.title, L.lang === "zh" ? 90 : 158);
  });
  return ps;
}

// Links auf dieselbe Seite in allen Sprachen (für Umschalter und hreflang)
const altFor = (pathPart) => LANGS.map((A) => ({ L: A, href: `${A.base}${pathPart}` }));

function langSwitch(L, alt) {
  return `<span class="lang-switch" role="group" aria-label="${esc(L.t("Language"))}">${alt.map(({ L: A, href }) =>
    `<a href="${href}" hreflang="${A.htmlLang}" lang="${A.htmlLang}"${A.lang === L.lang ? ' aria-current="true"' : ""} title="${esc(A.label)}">${esc(A.short)}</a>`).join("")}</span>`;
}
const altLinks = (alt) => [
  ...alt.map(({ L: A, href }) => `<link rel="alternate" hreflang="${A.htmlLang}" href="${SITE}${href}">`),
  `<link rel="alternate" hreflang="x-default" href="${SITE}${alt[0].href}">`
].join("\n  ");

const THEME_SCRIPT = `<script>(function(){var t;try{t=localStorage.getItem("theme")}catch(e){}if(t!=="light"&&t!=="dark")t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.setAttribute("data-theme",t);var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute("content",t==="dark"?"#0e0a0c":"#fbf8f9")})();</script>`;

function pageHead(L, { title, description, path: pathPart, ogType = "article", ogTitle, ld, alt, css = [] }) {
  const url = `${SITE}${L.base}${pathPart}`;
  return `<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="theme-color" content="#fbf8f9">
  ${THEME_SCRIPT}
  <link rel="canonical" href="${url}">
  ${altLinks(alt)}
  <meta property="og:type" content="${ogType}">
  <meta property="og:locale" content="${L.locale}">
  <meta property="og:site_name" content="Aya Draganova">
  <meta property="og:url" content="${url}">
  <meta property="og:title" content="${esc(ogTitle || title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:image" content="${SITE}/images/og.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  ${ld ? `<script type="application/ld+json">${json(ld)}</script>` : ""}
  <link rel="icon" type="image/png" href="/images/favicon.png">
  <link rel="apple-touch-icon" href="/images/favicon.png">
  <link rel="preload" as="font" type="font/woff2" href="/fonts/fraunces-latin.woff2" crossorigin>
  <link rel="preload" as="font" type="font/woff2" href="/fonts/dmsans-latin.woff2" crossorigin>
  <link rel="stylesheet" href="/style.css?v=${V}">
  ${css.map((c) => `<link rel="stylesheet" href="${c}">`).join("\n  ")}
  <script>document.documentElement.classList.add("js");</script>
</head>`;
}

const header = (L, alt, current) => `
  <a class="skip-link" href="#main">${esc(L.t("Skip to content"))}</a>

  <header class="site-header" id="top">
    <div class="header-inner">
      <a class="wordmark" href="${L.base}" aria-label="${esc(L.t("Aya Draganova, home"))}">
        <img class="wordmark-logo theme-light-only" src="/images/logo-mark.png" alt="" width="64" height="35"><img class="wordmark-logo theme-dark-only" src="/images/logo-mark-dark.png" alt="" width="64" height="35"><span class="wordmark-text">Aya Draganova</span>
      </a>

      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav">
        <span class="menu-toggle-bars" aria-hidden="true"></span>
        <span class="visually-hidden">${esc(L.t("Menu"))}</span>
      </button>

      <nav class="site-nav" id="site-nav" aria-label="${esc(L.t("Main navigation"))}">
        <a href="${L.base}#atlas">${esc(L.t("Map"))}</a>
        <a href="${L.base}journal.html"${current === "journal" ? ' aria-current="page"' : ""}>${esc(L.t("Journal"))}</a>
        <a href="${L.base}#about">${esc(L.t("About"))}</a>
        ${langSwitch(L, alt)}
        <a class="button button-small" href="${L.base}#contact">${esc(L.t("Contact"))}</a>
      </nav>
      <button class="icon-button theme-toggle" type="button" aria-label="${esc(L.t("Switch to dark mode"))}"></button>
    </div>
  </header>`;

const footer = (L) => `
  <footer class="site-footer journal-footer">
    <div class="footer-inner">
      <div class="footer-base">
        <p>© <span id="year">${new Date().getFullYear()}</span> Aya Draganova · <a href="${L.base}privacy.html">${esc(L.t("Privacy"))}</a></p>
        <a class="to-top" href="${L.base}#atlas">${esc(L.t("Back to the map"))} <span aria-hidden="true">↑</span></a>
      </div>
    </div>
  </footer>`;

const scripts = (L, extra = []) => [
  ...(L.lang === "en" ? [] : [`/i18n/${L.lang}.ui.js?v=${V}`]),
  `/site.js?v=${V}`,
  ...extra
].map((s) => `  <script src="${s}" defer></script>`).join("\n");

const followButton = (L) => (insta
  ? `<a class="button" href="${esc(insta.url)}" target="_blank" rel="noopener">${icon("instagram")} ${esc(insta.handle ? L.t("Follow {handle}", { handle: insta.handle }) : L.t("On Instagram"))}</a>`
  : "");

function instaSection(p, L) {
  if (!p.insta.length) return "";
  const n = p.insta.length;
  return `
      <section class="reader-insta" aria-label="${esc(L.t("On Instagram"))}" data-insta="${esc(JSON.stringify(p.insta))}">
        <p class="eyebrow">${esc(L.t("On Instagram"))}</p>
        <div class="insta-consent">
          <p>${esc(n === 1 ? L.t("There is an Instagram post for this story.") : L.t("There are {n} Instagram posts for this story.", { n }))} ${esc(L.t("They load from Instagram, which shares your IP address with Meta."))} <a href="${L.base}privacy.html">${esc(L.t("Privacy"))}</a></p>
          <div class="insta-consent-actions">
            <button type="button" class="button" data-insta-load>${esc(n === 1 ? L.t("Show post") : L.t("Show {n} posts", { n }))}</button>
            <a class="insta-open mono" href="${esc(p.insta[0].url)}" target="_blank" rel="noopener">${esc(L.t("Open on Instagram ↗"))}</a>
          </div>
        </div>
      </section>`;
}

function storyPage(p, L, places, alt) {
  const { t } = L;
  const pathPart = `stories/${p.slug}/`;
  const url = `${SITE}${L.base}${pathPart}`;
  const prev = places[(p.index - 1 + places.length) % places.length];
  const next = places[(p.index + 1) % places.length];
  const nearby = places.filter((q) => q !== p).sort((a, b) => distance(p, a) - distance(p, b)).slice(0, 3);
  const recs = (p.recommend || []).filter(Boolean);
  const foods = (p.foods || []).map((f) => (typeof f === "string" ? { name: f } : f)).filter((f) => f && f.name).slice(0, 3);
  const mail = `mailto:${profile.email}?subject=${encodeURIComponent(t("Tip for {place}", { place: p.name }))}`;
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting", "@id": `${url}#story`, headline: p.title, name: p.seoTitle.replace(/ – Aya Draganova$/, ""),
        description: p.description, url, mainEntityOfPage: url, inLanguage: L.htmlLang, image: `${SITE}/${p.image || p.thumb || "images/og.png"}`,
        author: { "@type": "Person", "@id": `${SITE}/#aya`, name: profile.name, url: `${SITE}/` },
        publisher: { "@type": "Person", "@id": `${SITE}/#aya`, name: profile.name, url: `${SITE}/` },
        contentLocation: { "@type": "Place", name: `${p.name}, ${p.country}`, geo: { "@type": "GeoCoordinates", latitude: p.lat, longitude: p.lng } }
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: t("Home"), item: `${SITE}${L.base}` },
          { "@type": "ListItem", position: 2, name: t("Journal"), item: `${SITE}${L.base}journal.html` },
          { "@type": "ListItem", position: 3, name: p.name, item: url }
        ]
      }
    ]
  };
  const n = p.insta.length;

  return `<!DOCTYPE html>
<html lang="${L.htmlLang}">
${pageHead(L, { title: p.seoTitle, description: p.description, path: pathPart, ogTitle: p.title, ld, alt })}
<body>
${header(L, alt)}

  <main id="main" class="story-main">
    <nav class="breadcrumbs mono" aria-label="${esc(t("Breadcrumb"))}">
      <a href="${L.base}">${esc(t("Home"))}</a><span aria-hidden="true">/</span><a href="${L.base}journal.html">${esc(t("Journal"))}</a><span aria-hidden="true">/</span><span aria-current="page">${esc(p.name)}</span>
    </nav>

    <article class="reader-article story-page">
      <p class="eyebrow">${MARKERS[p.marker] ? `<svg class="marker-icon eyebrow-marker" viewBox="0 0 24 24" aria-hidden="true">${MARKERS[p.marker]}</svg>` : ""}${esc(p.name)}, ${esc(p.country)}</p>
      <h1>${esc(p.title)}</h1>
      <div class="reader-facts mono"><span>${esc(p.date)}</span>${n ? `<span>${esc(t(n === 1 ? "{n} Instagram post" : "{n} Instagram posts", { n }))}</span>` : ""}</div>
      ${p.image ? `<img class="reader-image" src="/${esc(p.image)}" alt="${esc(p.imageAlt || p.name)}" width="1200" height="800">` : ""}
      <div class="reader-body">${p.paragraphs.map((x) => `<p>${esc(x)}</p>`).join("")}</div>
${locator(p, L)}
      ${recs.length ? `
      <section class="reader-section" aria-labelledby="recs-title">
        <h2 class="eyebrow" id="recs-title">${esc(t("What I recommend"))}</h2>
        <ul class="recs">${recs.map((r) => `<li>${esc(r)}</li>`).join("")}</ul>
      </section>` : ""}
      ${foods.length ? `
      <section class="reader-section" aria-labelledby="foods-title">
        <h2 class="eyebrow" id="foods-title">${esc(t("My top {n} foods", { n: foods.length }))}</h2>
        <ol class="foods">${foods.map((f, k) => `<li><span class="food-rank">${k + 1}</span><span><strong>${esc(f.name)}</strong>${f.note ? `<span>${esc(f.note)}</span>` : ""}</span></li>`).join("")}</ol>
      </section>` : ""}
      ${instaSection(p, L)}

      <aside class="story-cta" aria-label="${esc(t("Stay in touch"))}">
        <p class="story-cta-title">${esc(t("Liked this postcard?"))}</p>
        <p>${esc(t("New trips show up on Instagram first."))} ${esc(t("Been to {place} yourself? Send me your best tip.", { place: p.name }))}</p>
        <div class="story-cta-actions">
          ${followButton(L)}
          <a class="button button-ghost" href="${esc(mail)}">${icon("mail")} ${esc(t("Email me a tip"))}</a>
        </div>
      </aside>
    </article>

    <section class="story-nearby" aria-labelledby="nearby-title">
      <h2 class="eyebrow" id="nearby-title">${esc(t("More stories nearby"))}</h2>
      <ul class="nearby-list">
        ${nearby.map((q) => `<li><a href="${L.base}stories/${q.slug}/"><span class="nearby-name">${esc(q.title)}</span><span class="mono">${esc(q.country)} · ${esc(q.date)}</span></a></li>`).join("\n        ")}
      </ul>
    </section>

    <nav class="reader-nav story-pager" aria-label="${esc(t("More stories"))}">
      <a href="${L.base}stories/${prev.slug}/"><span class="mono">${esc(t("← Previous"))}</span><span>${esc(prev.name)}</span></a>
      <a href="${L.base}stories/${next.slug}/"><span class="mono">${esc(t("Next →"))}</span><span>${esc(next.name)}</span></a>
    </nav>
  </main>
${footer(L)}

${scripts(L)}
</body>
</html>
`;
}

const cruisePage = cruisePageFactory({ VEHICLES, SITE, d3, world, findCountry, esc, json, icon, distance, profile, pageHead, header, footer, scripts, followButton, instaSection });

function redirectPage(to, title) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>${esc(title)} – Aya Draganova</title>
  <meta name="robots" content="noindex">
  <link rel="canonical" href="${SITE}${to.split("#")[0]}">
  <meta http-equiv="refresh" content="0; url=${esc(to)}">
  <script>location.replace(${json(to)});</script>
</head>
<body><p><a href="${esc(to)}">${esc(title)}</a></p></body>
</html>
`;
}

// Pfade relativ machen ("/style.css" -> "../../style.css"), je nach Tiefe der Seite: so klappt es
// auf dem Server und auch, wenn man die Datei direkt im Browser öffnet (file://)
const rel = (html, depth) => html.replace(/(href|src)="\/(?!\/)/g, `$1="${"../".repeat(depth)}`);

/* ---------- Story-Seiten in allen Sprachen ---------- */
// Diese Stories hatten früher eigene Seiten; die alten Adressen leiten weiter (Links von außen, Google)
const LEGACY = ["jamaica", "grand-cayman", "chichen-itza", "belize-city", "roatan", "puerto-limon", "panama-city", "cartagena", "budapest", "dubrovnik", "sarajevo"];
const sitemap = [];
let pages = 0, redirects = 0;
for (const L of LANGS) {
  const places = prepare(localize(RAW.places, L), L);
  const dir = `${L.dir}stories`;
  fs.rmSync(path.join(ROOT, dir), { recursive: true, force: true });
  const depth = L.lang === "en" ? 2 : 3;
  for (const p of places) {
    const alt = altFor(`stories/${p.slug}/`);
    const html = p.stops.length > 1 ? cruisePage(p, L, places, alt) : storyPage(p, L, places, alt);
    write(`${dir}/${p.slug}/index.html`, rel(html, depth));
    sitemap.push(`${SITE}${L.base}stories/${p.slug}/`);
    pages++;
    // Frühere englische Einzelseiten (vor dem Zusammenfassen) leiten auf den Stopp in der Reise-Story weiter
    for (const st of L.lang === "en" ? p.stops : []) {
      if (!LEGACY.includes(st.slug) || places.some((q) => q.slug === st.slug)) continue;
      write(`${dir}/${st.slug}/index.html`, rel(redirectPage(`${L.base}stories/${p.slug}/#${st.slug}`, `${p.title}: ${st.name}`), depth));
      redirects++;
    }
  }
}

/* ---------- Startseite, Journal und Datenschutz in allen Sprachen ---------- */
// Die englischen Dateien sind die Quellen. Zwischen <!--i18n:alt--> … <!--/i18n:alt--> (hreflang) und
// <!--i18n:switch--> … <!--/i18n:switch--> (Sprachumschalter) schreibt das Skript selbst.
const setRegion = (html, name, content) => {
  const re = new RegExp(`<!--i18n:${name}-->[\\s\\S]*?<!--/i18n:${name}-->`);
  if (!re.test(html)) throw new Error(`Markierung <!--i18n:${name}--> fehlt`);
  return html.replace(re, `<!--i18n:${name}-->${content}<!--/i18n:${name}-->`);
};
// Relativer Link von einer Seite in Sprache L zur gleichen Seite in Sprache X (klappt auch per file://)
const relLink = (L, X, file) => (L.lang === "en"
  ? (X.lang === "en" ? file : `${X.lang}/${file}`)
  : (X.lang === "en" ? `../${file}` : X.lang === L.lang ? file : `../${X.lang}/${file}`));

for (const file of ["index.html", "journal.html", "privacy.html"]) {
  const pathPart = file === "index.html" ? "" : file;
  const src = read(file);
  for (const L of LANGS) {
    const alt = altFor(pathPart);
    let html = setRegion(src, "alt", `\n  ${altLinks(alt)}\n  `);
    html = setRegion(html, "switch", langSwitch(L, LANGS.map((X) => ({ L: X, href: relLink(L, X, file) }))));
    if (L.lang === "en") {
      if (html !== src) write(file, html);
      sitemap.push(`${SITE}/${pathPart}`);
      continue;
    }
    html = html.replace(/<html lang="en">/, `<html lang="${L.htmlLang}">`);
    for (const [a, b] of L.pages) if (html.includes(a)) html = html.split(a).join(b);
    if (file === "privacy.html" && L.privacy) html = html.replace(/(<main[^>]*>)[\s\S]*?(<\/main>)/, `$1${L.privacy}$2`);
    html = html
      .replace(new RegExp(`(href|content)="${SITE}/${pathPart.replace(".", "\\.")}"`, "g"), `$1="${SITE}/${L.lang}/${pathPart}"`)
      .replace(/property="og:locale" content="en_US"/, `property="og:locale" content="${L.locale}"`)
      .replace(/"inLanguage":"en"/g, `"inLanguage":"${L.htmlLang}"`);
    // Dateien eine Ebene höher: Bilder, Schriften, Skripte, Styles (nicht die Seitenlinks)
    html = html.replace(/(href|src)="(?![a-z]+:|\/|#|\.\.\/)([^"]+)"/g, (m, attr, val) =>
      /^(stories\/|[\w-]+\.html(?:[#?]|$)|index\.html|\.\/)/.test(val) ? m : `${attr}="../${val}"`);
    // Übersetzungen für die Skripte vor dem ersten Seitenskript laden
    html = html.replace(/(\s*<script src="\.\.\/(?:script|journal|site)\.js[^"]*" defer><\/script>)/, `\n  <script src="../i18n/${L.lang}${file === "privacy.html" ? ".ui" : ""}.js?v=${V}" defer></script>$1`);
    write(`${L.lang}/${file}`, html);
    sitemap.push(`${SITE}/${L.lang}/${pathPart}`);
  }
}

/* ---------- Übersetzungen für den Browser ---------- */
// Gleiche Logik wie localize() oben, damit Karte, Popup und Kacheln übersetzt sind
const RUNTIME = `
window.I18N_LANG = L.lang;
window.t = function (s, v) {
  var r = Object.prototype.hasOwnProperty.call(L.ui, s) ? L.ui[s] : s;
  return v ? String(r).replace(/\\{(\\w+)\\}/g, function (m, k) { return v[k] != null ? v[k] : m; }) : r;
};
// Bilder liegen eine Ebene höher als die Sprachordner (de/, bg/, zh/)
var up = function (u) { return u && !/^(\\/|[a-z]+:|\\.\\.\\/)/.test(u) ? "../" + u : u; };
if (typeof places !== "undefined") places.forEach(function (p) { p.thumb = up(p.thumb); p.image = up(p.image); });
if (typeof profile !== "undefined") profile.photo = up(profile.photo);
if (L.places && typeof places !== "undefined") {
  var slug = function (s) { return s.toLowerCase().normalize("NFD").replace(/[\\u0300-\\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""); };
  var foods = function (f) { return f.map(function (x) { return { name: x[0], note: x[1] }; }); };
  places.forEach(function (p) {
    p.slug = slug(p.name);
    (p.stops || []).forEach(function (s) { s.slug = slug(s.name); });
    var tr = L.places[p.slug];
    if (!tr) return;
    ["name", "country", "title", "text", "date"].forEach(function (k) { if (tr[k]) p[k] = tr[k]; });
    if (tr.recommend) p.recommend = tr.recommend;
    if (tr.foods) p.foods = foods(tr.foods);
    (p.stops || []).forEach(function (s) {
      var ts = tr.stops && tr.stops[s.slug];
      if (!ts) return;
      ["name", "country", "text"].forEach(function (k) { if (ts[k]) s[k] = ts[k]; });
      if (ts.recommend) s.recommend = ts.recommend;
      if (ts.foods) s.foods = foods(ts.foods);
    });
  });
}
if (L.profile && typeof profile !== "undefined") {
  profile.intro = L.profile.intro || profile.intro;
  profile.bio = L.profile.bio || profile.bio;
  (profile.facts || []).forEach(function (f) {
    var tr = L.profile.facts && L.profile.facts[f.label];
    if (tr) { f.label = tr[0]; if (tr[1]) f.value = tr[1]; }
  });
}`;
fs.rmSync(path.join(ROOT, "i18n"), { recursive: true, force: true });
for (const L of LANGS.filter((x) => x.lang !== "en")) {
  const banner = "// Automatisch erzeugt aus _i18n/" + L.lang + ".js von _tools/build.mjs – nicht von Hand ändern.\n";
  write(`i18n/${L.lang}.js`, `${banner}(function () {\nvar L = ${JSON.stringify({ lang: L.lang, ui: L.ui, places: L.places, profile: L.profile })};\n${RUNTIME}\n})();\n`);
  write(`i18n/${L.lang}.ui.js`, `${banner}(function () {\nvar L = ${JSON.stringify({ lang: L.lang, ui: L.ui })};\n${RUNTIME}\n})();\n`);
}

/* ---------- Sitemap ---------- */
const today = new Date().toISOString().slice(0, 10);
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemap.map((u) => `  <url>\n    <loc>${u}</loc>${/\/(journal\.html)?$|\/(de|bg|zh)\/$/.test(u) ? `\n    <lastmod>${today}</lastmod>` : ""}\n  </url>`).join("\n")}
</urlset>
`);



console.log(`${pages} Story-Seiten in ${LANGS.length} Sprachen, ${redirects} Weiterleitungen, sitemap.xml (${sitemap.length} URLs)`);
