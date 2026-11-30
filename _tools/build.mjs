// Baut aus places.js eine eigene Seite pro Bericht (stories/<ort>/index.html),
// dazu sitemap.xml und feed.xml. Ohne Abhängigkeiten, nur Node (>= 18):
//
//   node _tools/build.mjs
//
// Nach jeder Änderung an places.js oder profile.js ausführen und die erzeugten Dateien mit committen.
// Der Ordner _tools wird von GitHub Pages (Jekyll) nicht veröffentlicht.

import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://ayadraganova.pink";
const require = createRequire(import.meta.url);
const d3 = require(path.join(ROOT, "vendor/d3.v7.min.js"));

/* ---------- Daten laden (die Dateien sind für den Browser geschrieben) ---------- */
const ctx = { window: {} };
vm.createContext(ctx);
for (const f of ["places.js", "profile.js", "data/world.js"]) {
  vm.runInContext(fs.readFileSync(path.join(ROOT, f), "utf8"), ctx, { filename: f });
}
// Kopie über JSON, damit die Objekte aus dem vm-Kontext sich wie normale Objekte verhalten
const { places, profile } = JSON.parse(vm.runInContext("JSON.stringify({ places, profile })", ctx));
const TOPO = JSON.parse(vm.runInContext("JSON.stringify(window.WORLD_TOPO)", ctx));

/* ---------- Helfer ---------- */
const esc = (s = "") =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const slugify = (s) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const fmtCoord = (lat, lng) =>
  `${Math.abs(lat).toFixed(2)}° ${lat >= 0 ? "N" : "S"} · ${Math.abs(lng).toFixed(2)}° ${lng >= 0 ? "E" : "W"}`;
const clip = (s, n) => (s.length <= n ? s : s.slice(0, s.lastIndexOf(" ", n - 1)).replace(/[,;:.\s]+$/, "") + "…");
const json = (o) => JSON.stringify(o).replace(/</g, "\\u003c");

const MARKERS = {
  heart: '<path d="M12 20.5s-7.6-4.6-9.6-9.3C.9 7.7 3.1 4 6.8 4c2.2 0 3.7 1.2 5.2 3 1.5-1.8 3-3 5.2-3 3.7 0 5.9 3.7 4.4 7.2-2 4.7-9.6 9.3-9.6 9.3z"/>',
  home: '<path d="M2.8 11.2 12 3.6l9.2 7.6c.4.3.1.9-.4.9H19.5V20a1 1 0 0 1-1 1h-4v-6h-5v6h-4a1 1 0 0 1-1-1v-7.9H3.2c-.5 0-.8-.6-.4-.9z"/>',
  ship: '<path d="M2.5 13.5h19l-2.7 5a2 2 0 0 1-1.8 1H7a2 2 0 0 1-1.8-1zM5.5 12.5v-2.8a1 1 0 0 1 1-1h11a1 1 0 0 1 1 1v2.8zM9.5 7.7V5.2a1 1 0 0 1 1-1h3.5v3.5z"/>',
  car: '<path d="M2.5 16.5v-4c0-1 .6-1.8 1.6-2.1l1.9-.5 2.1-3.7A2 2 0 0 1 9.8 5h4.4a2 2 0 0 1 1.7 1.2l2.1 3.7 1.9.5c1 .3 1.6 1.1 1.6 2.1v4z"/><circle cx="7.3" cy="17.6" r="2.4"/><circle cx="16.7" cy="17.6" r="2.4"/>'
};
const ICONS = {
  instagram: '<rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.6" cy="6.4" r=".7" fill="currentColor" stroke="none"/>',
  mail: '<rect x="2.5" y="4.5" width="19" height="15" rx="2.5"/><path d="m3 6.5 9 6.5 9-6.5"/>'
};
const icon = (n) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]}</svg>`;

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
function locator(p) {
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
  return `
      <figure class="story-map">
        <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Map: ${esc(p.name)}, ${esc(p.country)}">
          ${paths.map((x) => `<path class="${x.cls}" d="${x.d}"/>`).join("")}
          <circle class="pin-halo" cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="12"/>
          <circle class="pin-dot" cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="6"/>
        </svg>
        <figcaption class="mono"><span>${fmtCoord(p.lat, p.lng)}</span><a href="/#${p.slug}">Open on the big map →</a></figcaption>
      </figure>`;
}

/* ---------- Bausteine ---------- */
const insta = (profile.socials || []).find((s) => s.network === "instagram" && s.url);
const instaUrl = (u) => {
  const m = String(u).match(/^https?:\/\/(?:www\.)?instagram\.com\/(?:[\w.]+\/)?(p|reel|reels|tv)\/([\w-]+)/i);
  return m ? `https://www.instagram.com/${m[1].toLowerCase() === "reels" ? "reel" : m[1].toLowerCase()}/${m[2]}/` : null;
};

places.forEach((p, i) => {
  p.index = i;
  p.slug = slugify(p.name);
  p.paragraphs = (p.text || "").split(/\n\n+/).filter(Boolean);
  p.stops = (p.stops || []).map((st) => ({
    ...st,
    slug: slugify(st.name),
    paragraphs: (st.text || "").split(/\n\n+/).filter(Boolean),
    insta: (st.instagram || []).map((u) => instaUrl(typeof u === "string" ? u : u.url)).filter(Boolean)
  }));
  const own = (p.instagram || []).map((x) => (typeof x === "string" ? { url: x } : x));
  const fromStops = p.stops.flatMap((st) => st.insta.map((url) => ({ url, place: st.name, year: st.year })));
  p.insta = [...own, ...fromStops].map((x) => ({ ...x, url: instaUrl(x.url) })).filter((x) => x.url);
  const where = p.country && p.country !== p.name && p.country.length <= 22 ? `${p.name}, ${p.country}` : p.name;
  p.seoTitle = p.seoTitle || `${where}: Travel Tips & Top 3 Foods – Aya Draganova`;
  p.description = clip(p.paragraphs[0] || p.title, 158);
});

const distance = (a, b) => d3.geoDistance([a.lng, a.lat], [b.lng, b.lat]);

const header = (current) => `
  <a class="skip-link" href="#main">Skip to content</a>

  <header class="site-header" id="top">
    <div class="header-inner">
      <a class="wordmark" href="/" aria-label="Aya Draganova, home">
        <img class="wordmark-logo theme-light-only" src="/images/logo-mark.png" alt="" width="64" height="35"><img class="wordmark-logo theme-dark-only" src="/images/logo-mark-dark.png" alt="" width="64" height="35"><span class="wordmark-text">Aya Draganova</span>
      </a>

      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav">
        <span class="menu-toggle-bars" aria-hidden="true"></span>
        <span class="visually-hidden">Menu</span>
      </button>

      <nav class="site-nav" id="site-nav" aria-label="Main navigation">
        <a href="/#atlas">Map</a>
        <a href="/journal.html"${current === "journal" ? ' aria-current="page"' : ""}>Journal</a>
        <a href="/#about">About</a>
        <a class="button button-small" href="/#contact">Contact</a>
      </nav>
      <button class="icon-button theme-toggle" type="button" aria-label="Switch to dark mode"></button>
    </div>
  </header>`;

const footer = `
  <footer class="site-footer journal-footer">
    <div class="footer-inner">
      <div class="footer-base">
        <p>© <span id="year">${new Date().getFullYear()}</span> Aya Draganova · <a href="/privacy.html">Privacy</a> · <a href="/feed.xml">RSS</a></p>
        <a class="to-top" href="/#atlas">Back to the map <span aria-hidden="true">↑</span></a>
      </div>
    </div>
  </footer>`;

const THEME_SCRIPT = `<script>(function(){var t;try{t=localStorage.getItem("theme")}catch(e){}if(t!=="light"&&t!=="dark")t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.setAttribute("data-theme",t);var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute("content",t==="dark"?"#0e0a0c":"#fbf8f9")})();</script>`;

function storyPage(p) {
  const url = `${SITE}/stories/${p.slug}/`;
  const prev = places[(p.index - 1 + places.length) % places.length];
  const next = places[(p.index + 1) % places.length];
  const nearby = places.filter((q) => q !== p).sort((a, b) => distance(p, a) - distance(p, b)).slice(0, 3);
  const recs = (p.recommend || []).filter(Boolean);
  const foods = (p.foods || []).map((f) => (typeof f === "string" ? { name: f } : f)).filter((f) => f && f.name).slice(0, 3);
  const mail = `mailto:${profile.email}?subject=${encodeURIComponent(`Tip for ${p.name}`)}`;
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#story`,
        headline: p.title,
        name: p.seoTitle.replace(/ – Aya Draganova$/, ""),
        description: p.description,
        url,
        mainEntityOfPage: url,
        inLanguage: "en",
        image: `${SITE}/${p.image || p.thumb || "images/og.png"}`,
        author: { "@type": "Person", "@id": `${SITE}/#aya`, name: profile.name, url: `${SITE}/` },
        publisher: { "@type": "Person", "@id": `${SITE}/#aya`, name: profile.name, url: `${SITE}/` },
        contentLocation: { "@type": "Place", name: `${p.name}, ${p.country}`, geo: { "@type": "GeoCoordinates", latitude: p.lat, longitude: p.lng } }
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: "Journal", item: `${SITE}/journal.html` },
          { "@type": "ListItem", position: 3, name: p.name, item: url }
        ]
      }
    ]
  };

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(p.seoTitle)}</title>
  <meta name="description" content="${esc(p.description)}">
  <meta name="theme-color" content="#fbf8f9">
  ${THEME_SCRIPT}
  <link rel="canonical" href="${url}">
  <meta property="og:type" content="article">
  <meta property="og:locale" content="en_US">
  <meta property="og:site_name" content="Aya Draganova">
  <meta property="og:url" content="${url}">
  <meta property="og:title" content="${esc(p.title)}">
  <meta property="og:description" content="${esc(p.description)}">
  <meta property="og:image" content="${SITE}/images/og.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="The world, one place at a time. A travel journal by Aya Draganova.">
  <meta name="twitter:card" content="summary_large_image">
  <script type="application/ld+json">${json(ld)}</script>
  <link rel="icon" type="image/png" href="/images/favicon.png">
  <link rel="apple-touch-icon" href="/images/favicon.png">
  <link rel="alternate" type="application/rss+xml" title="Aya Draganova – Travel Journal" href="${SITE}/feed.xml">
  <link rel="preload" as="font" type="font/woff2" href="/fonts/fraunces-latin.woff2" crossorigin>
  <link rel="preload" as="font" type="font/woff2" href="/fonts/dmsans-latin.woff2" crossorigin>
  <link rel="stylesheet" href="/style.css?v=20261204">
  <script>document.documentElement.classList.add("js");</script>
</head>
<body>
${header()}

  <main id="main" class="story-main">
    <nav class="breadcrumbs mono" aria-label="Breadcrumb">
      <a href="/">Home</a><span aria-hidden="true">/</span><a href="/journal.html">Journal</a><span aria-hidden="true">/</span><span aria-current="page">${esc(p.name)}</span>
    </nav>

    <article class="reader-article story-page">
      <p class="eyebrow">${MARKERS[p.marker] ? `<svg class="marker-icon eyebrow-marker" viewBox="0 0 24 24" aria-hidden="true">${MARKERS[p.marker]}</svg>` : ""}${esc(p.name)}, ${esc(p.country)}</p>
      <h1>${esc(p.title)}</h1>
      <div class="reader-facts mono"><span>${esc(p.date)}</span>${p.insta.length ? `<span>${p.insta.length} Instagram ${p.insta.length === 1 ? "post" : "posts"}</span>` : ""}</div>
      ${p.image ? `<img class="reader-image" src="/${esc(p.image)}" alt="${esc(p.imageAlt || p.name)}" width="1200" height="800">` : ""}
      <div class="reader-body">${p.paragraphs.map((t) => `<p>${esc(t)}</p>`).join("")}</div>
${locator(p)}
      ${recs.length ? `
      <section class="reader-section" aria-labelledby="recs-title">
        <h2 class="eyebrow" id="recs-title">What I recommend</h2>
        <ul class="recs">${recs.map((r) => `<li>${esc(r)}</li>`).join("")}</ul>
      </section>` : ""}
      ${foods.length ? `
      <section class="reader-section" aria-labelledby="foods-title">
        <h2 class="eyebrow" id="foods-title">My top ${foods.length} foods</h2>
        <ol class="foods">${foods.map((f, n) => `<li><span class="food-rank">${n + 1}</span><span><strong>${esc(f.name)}</strong>${f.note ? `<span>${esc(f.note)}</span>` : ""}</span></li>`).join("")}</ol>
      </section>` : ""}
      ${p.insta.length ? `
      <section class="reader-insta" aria-label="On Instagram" data-insta="${esc(JSON.stringify(p.insta))}">
        <p class="eyebrow">On Instagram</p>
        <div class="insta-consent">
          <p>${p.insta.length === 1 ? "There is an Instagram post" : `There are ${p.insta.length} Instagram posts`} for this story. They load from Instagram, which shares your IP address with Meta. <a href="/privacy.html">Privacy</a></p>
          <div class="insta-consent-actions">
            <button type="button" class="button" data-insta-load>Show ${p.insta.length === 1 ? "post" : `${p.insta.length} posts`}</button>
            <a class="insta-open mono" href="${esc(p.insta[0].url)}" target="_blank" rel="noopener">Open on Instagram ↗</a>
          </div>
        </div>
      </section>` : ""}

      <aside class="story-cta" aria-label="Stay in touch">
        <p class="story-cta-title">Liked this postcard?</p>
        <p>New trips show up on Instagram first. Been to ${esc(p.name)} yourself? Send me your best tip.</p>
        <div class="story-cta-actions">
          ${insta ? `<a class="button" href="${esc(insta.url)}" target="_blank" rel="noopener">${icon("instagram")} Follow ${esc(insta.handle || "on Instagram")}</a>` : ""}
          <a class="button button-ghost" href="${esc(mail)}">${icon("mail")} Email me a tip</a>
        </div>
      </aside>
    </article>

    <section class="story-nearby" aria-labelledby="nearby-title">
      <h2 class="eyebrow" id="nearby-title">More stories nearby</h2>
      <ul class="nearby-list">
        ${nearby.map((q) => `<li><a href="/stories/${q.slug}/"><span class="nearby-name">${esc(q.title)}</span><span class="mono">${esc(q.country)} · ${esc(q.date)}</span></a></li>`).join("\n        ")}
      </ul>
    </section>

    <nav class="reader-nav story-pager" aria-label="More stories">
      <a href="/stories/${prev.slug}/"><span class="mono">← Previous</span><span>${esc(prev.name)}</span></a>
      <a href="/stories/${next.slug}/"><span class="mono">Next →</span><span>${esc(next.name)}</span></a>
    </nav>
  </main>
${footer}

  <script src="/site.js?v=20261204" defer></script>
</body>
</html>
`;
}

/* ---------- Kreuzfahrt (type: "cruise") ---------- */
import { cruisePageFactory } from "./cruise.mjs";
const cruisePage = cruisePageFactory({ SITE, d3, world, findCountry, esc, json, clip, slugify, places, profile, header, footer, THEME_SCRIPT, icon, insta, distance, MARKERS });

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
<body><p>This story moved: <a href="${esc(to)}">${esc(title)}</a></p></body>
</html>
`;
}

/* ---------- Schreiben ---------- */
const storiesDir = path.join(ROOT, "stories");
fs.rmSync(storiesDir, { recursive: true, force: true });
// Pfade relativ machen ("/style.css" -> "../../style.css"): so klappt es auf dem Server
// und auch, wenn man die Datei direkt im Browser öffnet (file://)
const rel = (html) => html.replace(/(href|src)="\/(?!\/)/g, '$1="../../');
let redirects = 0;
for (const p of places) {
  const dir = path.join(storiesDir, p.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), rel(p.stops.length > 1 ? cruisePage(p) : storyPage(p)));
  // Alte Einzelseiten der Häfen leiten auf den Hafen in der Kreuzfahrt-Story weiter
  for (const st of p.stops) {
    if (places.some((q) => q.slug === st.slug)) continue;
    const rd = path.join(storiesDir, st.slug);
    fs.mkdirSync(rd, { recursive: true });
    fs.writeFileSync(path.join(rd, "index.html"), redirectPage(`/stories/${p.slug}/#${st.slug}`, `${p.title}: ${st.name}`));
    redirects++;
  }
}

const today = new Date().toISOString().slice(0, 10);
const urls = [
  { loc: `${SITE}/`, lastmod: today },
  { loc: `${SITE}/journal.html`, lastmod: today },
  { loc: `${SITE}/privacy.html` },
  ...places.map((p) => ({ loc: `${SITE}/stories/${p.slug}/` }))
];
fs.writeFileSync(path.join(ROOT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url>\n    <loc>${u.loc}</loc>${u.lastmod ? `\n    <lastmod>${u.lastmod}</lastmod>` : ""}\n  </url>`).join("\n")}
</urlset>
`);

fs.writeFileSync(path.join(ROOT, "feed.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Aya Draganova – Travel Journal</title>
    <link>${SITE}/</link>
    <description>Travel stories, tips and food picks, one place at a time.</description>
    <language>en</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${SITE}/feed.xml" rel="self" type="application/rss+xml"/>
${places.map((p) => `    <item>
      <title>${esc(p.title)}</title>
      <link>${SITE}/stories/${p.slug}/</link>
      <guid isPermaLink="true">${SITE}/stories/${p.slug}/</guid>
      <description>${esc(p.description)}</description>
      <category>${esc(p.country)}</category>
    </item>`).join("\n")}
  </channel>
</rss>
`);

console.log(`${places.length} story pages, ${redirects} redirects, sitemap.xml (${urls.length} URLs), feed.xml`);
