// Vorlage für Reisen mit mehreren Stopps (places.js: type: "cruise" oder "roadtrip", stops: [...]).
// Wird von build.mjs benutzt. Animationen und Scroll-Logik: /cruise.css und /cruise.js

const V = "20261204"; // Versionsstempel für cruise.css / cruise.js

// Linien-Icons für die Hafen-Karten (64er Raster)
const PORT_ICONS = {
  palm: '<path d="M30 60c1-14 3-26 8-38"/><path d="M38 22c-4-7-13-10-22-6 8 0 15 3 22 6z"/><path d="M38 22c3-8 11-12 20-10-7 2-14 5-20 10z"/><path d="M38 22c-8-1-16 4-19 12 5-6 12-10 19-12z"/><path d="M38 22c8 0 15 6 16 14-4-7-10-11-16-14z"/><path d="M8 60h48"/>',
  stingray: '<path d="M32 14c10 6 22 12 26 18-8 1-18 4-26 10-8-6-18-9-26-10 4-6 16-12 26-18z"/><path d="M32 42c0 6-2 10-6 14"/><circle cx="27" cy="26" r="1.5"/><circle cx="37" cy="26" r="1.5"/>',
  pyramid: '<path d="M6 54h52M12 54v-8h40v8M16 46v-8h32v8M20 38v-8h24v8M24 30v-8h16v8M28 22v-6h8v6"/><path d="M29 54V40h6v14"/>',
  boat: '<path d="M10 40h44l-6 10H16z"/><path d="M22 40V30h16l6 10"/><path d="M6 57c4 0 6-3 10-3s6 3 10 3 6-3 10-3 6 3 10 3 6-3 10-3"/>',
  sloth: '<circle cx="32" cy="32" r="20"/><path d="M18 31c2-7 10-7 11 0 1 5-9 7-11 0zM46 31c-2-7-10-7-11 0-1 5 9 7 11 0z"/><circle cx="24" cy="31" r="1.6"/><circle cx="40" cy="31" r="1.6"/><path d="M30 38h4M27 43c3 2 7 2 10 0"/>',
  cocoa: '<path d="M32 8c10 6 14 16 14 24s-4 18-14 24C22 50 18 40 18 32s4-18 14-24z"/><path d="M32 8v48M25 13c-2 6-2 32 0 38M39 13c2 6 2 32 0 38"/>',
  canal: '<path d="M6 52h52M14 52V20M50 52V20M14 40h36"/><path d="M20 40l3 5h18l3-5z"/><path d="M26 40v-5h10v5"/><path d="M14 26h36"/>',
  coffee: '<path d="M14 28h30v12a12 12 0 0 1-12 12h-6a12 12 0 0 1-12-12z"/><path d="M44 32h4a5 5 0 0 1 0 10h-5"/><path d="M10 58h40"/><path class="port-steam" d="M24 22c-3-4 3-6 0-10M32 22c-3-4 3-6 0-10"/>',
  sun: '<circle cx="32" cy="32" r="11"/><path d="M32 8v6M32 50v6M8 32h6M50 32h6M15 15l4 4M45 45l4 4M49 15l-4 4M19 45l-4 4"/>',
  flag: '<path d="M16 58V8"/><path d="M16 10h30l-6 9 6 9H16"/><path d="M8 58h20"/>',
  bridge: '<path d="M4 44h56M10 44V28M54 44V28M10 28c8 6 14 8 22 8s14-2 22-8"/><path d="M18 44v-9M26 44v-7M38 44v-7M46 44v-9"/><path d="M4 54c4 0 6-3 10-3s6 3 10 3 6-3 10-3 6 3 10 3 6-3 10-3"/>',
  heart: '<path d="M32 54S10 40 10 24a11 11 0 0 1 22-4 11 11 0 0 1 22 4c0 16-22 30-22 30z"/><path d="M32 10V4M22 26c1-4 4-6 7-6"/>',
  waterfall: '<path d="M8 18h48"/><path d="M18 18v26M26 18v32M34 18v28M42 18v34M50 18v22"/><path d="M6 56c4 0 6-3 10-3s6 3 10 3 6-3 10-3 6 3 10 3 6-3 10-3"/>',
  column: '<path d="M10 14h44M14 20h36M12 58h40M16 52h32"/><path d="M20 20v32M28 20v32M36 20v32M44 20v32"/><path d="M10 14l22-8 22 8"/>',
  tower: '<path d="M18 58V22h28v36M14 22h36M14 22v-6h6v4h6v-4h6v4h6v-4h6v4h6v6"/><path d="M28 58V46a4 4 0 0 1 8 0v12M26 32h4M34 32h4"/>',
  cezve: '<path d="M14 26h24l-3 24a6 6 0 0 1-6 5h-6a6 6 0 0 1-6-5z"/><path d="M38 30h18"/><path d="M12 26c0-3 2-4 4-4h20c2 0 4 1 4 4"/><path class="port-steam" d="M22 18c-3-4 3-6 0-10M30 18c-3-4 3-6 0-10"/>',
  fortress: '<path d="M6 58V30h10v-6h6v6h20v-6h6v6h10v28"/><path d="M6 30v-6h4v6M54 30v-6h4v6"/><path d="M28 58V46a4 4 0 0 1 8 0v12M14 40h4M46 40h4"/>'
};

// Farbverläufe der Hafen-Karten (werden der Reihe nach vergeben, stop.colors überschreibt)
const PALETTE = [
  ["#14a37f", "#ffd23f"], ["#00a6d6", "#8be3f2"], ["#ff6b4a", "#ffb86b"], ["#2d6a4f", "#80cfa0"],
  ["#e9479f", "#ffd84d"], ["#8d5524", "#e7a94b"], ["#3a6df0", "#9b5cf0"], ["#ff1f77", "#ffb703"]
];

// Periodische Welle über 2880 Einheiten (zwei gleiche Hälften, damit die Animation nahtlos läuft)
const wave = (period, amp, base, h) => {
  let d = `M0 ${base}`;
  for (let x = 0; x < 2880; x += period) d += ` Q${x + period / 4} ${base - amp} ${x + period / 2} ${base} T${x + period} ${base}`;
  return `${d} V${h} H0Z`;
};

// Schiff von der Seite (Bug rechts)
const SHIP = `
  <g class="ship-smoke" aria-hidden="true"><circle cx="262" cy="22" r="9"/><circle cx="262" cy="22" r="9"/><circle cx="262" cy="22" r="9"/></g>
  <path class="ship-funnel" d="M236 64 244 30h40l-4 34z"/><path class="ship-funnel-top" d="M244 30h40l-2 9h-40z"/>
  <path class="ship-mast" d="M352 60V30"/><path class="ship-flag" d="M352 30l20 5-20 5z"/>
  <rect class="ship-deck" x="150" y="60" width="290" height="22" rx="6"/>
  <path class="ship-deck" d="M410 60V46a6 6 0 0 1 6-6h46l18 20z"/>
  <path class="ship-glass" d="M420 50h48"/>
  <rect class="ship-deck" x="110" y="80" width="392" height="24" rx="6"/>
  <rect class="ship-deck" x="80" y="102" width="462" height="26" rx="6"/>
  <path class="ship-windows" d="M170 71h255M126 92h362M98 115h428"/>
  <path class="ship-boats" d="M150 100h320"/>
  <path class="ship-hull" d="M28 126h586l-42 60q-4 6-12 6H86q-12 0-20-10z"/>
  <path class="ship-stripe" d="M35 137h571l-6 8H41z"/>
  <path class="ship-portholes" d="M84 158h470"/>
  <path class="ship-keel" d="M52 170h536l-16 16q-4 6-12 6H86q-12 0-20-10z"/>`;

// Auto von der Seite (Front rechts), mit Koffer auf dem Dach
const CAR = `
  <path class="car-beam" d="M588 124 780 92v76z"/>
  <g class="car-puffs" aria-hidden="true"><circle cx="52" cy="156" r="7"/><circle cx="52" cy="156" r="7"/><circle cx="52" cy="156" r="7"/></g>
  <rect class="car-rack" x="250" y="44" width="130" height="8" rx="4"/>
  <rect class="car-bag" x="262" y="20" width="60" height="26" rx="5"/><rect class="car-bag2" x="326" y="26" width="44" height="20" rx="5"/>
  <path class="car-strap" d="M292 20v26M348 26v20"/>
  <path class="car-body" d="M60 150q0-30 30-38l100-12q40-44 110-44h100q50 2 90 44l70 10q30 6 32 30v18q0 8-8 8H68q-8 0-8-8z"/>
  <path class="car-glass" d="M214 100q30-28 86-30h40v30zM352 70h48q40 2 70 30H352z"/>
  <path class="car-trim" d="M70 132h515M346 100v62"/>
  <circle class="car-head" cx="582" cy="128" r="9"/><rect class="car-tail" x="60" y="122" width="10" height="14" rx="3"/>
  <rect class="car-bumper" x="56" y="156" width="540" height="12" rx="6"/>
  <g class="car-wheel" transform="translate(170 166)"><circle class="car-tyre" r="34"/><circle class="car-rim" r="18"/><path class="car-spokes" d="M-18 0h36M0-18v36M-12.7-12.7l25.4 25.4M12.7-12.7l-25.4 25.4"/></g>
  <g class="car-wheel" transform="translate(484 166)"><circle class="car-tyre" r="34"/><circle class="car-rim" r="18"/><path class="car-spokes" d="M-18 0h36M0-18v36M-12.7-12.7l25.4 25.4M12.7-12.7l-25.4 25.4"/></g>`;

// Berge (gezackt) und Bäume, nahtlos über 2880 Einheiten
const peaks = (period, amp, base, h, seed) => {
  let pts = [];
  for (let x = 0, k = 0; x < 1440; x += period, k++) {
    const f = 0.55 + 0.45 * (((k + 1) * seed) % 7) / 6;
    pts.push([x, base], [x + period / 2, base - amp * f]);
  }
  const half = pts.map(([x, y]) => `${x} ${y.toFixed(0)}`).join(" L");
  const half2 = pts.map(([x, y]) => `${x + 1440} ${y.toFixed(0)}`).join(" L");
  return `M${half} L${half2} L2880 ${base} V${h} H0Z`;
};
const TREES = [[60, 1], [190, .8], [300, 1.15], [470, .9], [640, 1.05], [760, .75], [930, 1.1], [1080, .85], [1230, 1], [1350, .8]];
const trees = (base) => [0, 1440].map((o) => TREES.map(([x, sc]) => {
  const X = x + o, hgt = 70 * sc, w = 26 * sc;
  return `<path d="M${X} ${base - hgt}L${X + w} ${base - 12}H${X - w}Z"/><rect x="${X - 3}" y="${base - 14}" width="6" height="14"/>`;
}).join("")).join("");

const THEMES = {
  cruise: {
    unit: "Port", units: "ports", stamp: "PORT OF CALL", cue: "Set sail", tips: "My first-cruise tips",
    cta: "Liked this voyage?", ctaText: "Been on a Caribbean cruise yourself? Send me your best tip.", mail: "Tip for my next cruise",
    end: (p) => `⚓ ${p.stops.length} ports later: back home, already planning the next one.`, em: /(cruise)/i, dist: "km port to port"
  },
  roadtrip: {
    unit: "Stop", units: "stops", stamp: "ROAD TRIP", cue: "Hit the road", tips: "My road-trip tips",
    cta: "Liked this road trip?", ctaText: "Driven through the Balkans yourself? Send me your best tip.", mail: "Tip for my next road trip",
    end: (p) => `🚗 ${p.stops.length} stops later: back in ${p.stops[0].name}, already planning the next one.`, em: /(road trip)/i, dist: "km, straight line"
  }
};

export function cruisePageFactory(h) {
  const { SITE, d3, world, findCountry, esc, json, places, profile, header, footer, THEME_SCRIPT, icon, insta, distance } = h;

  const anchorOf = (s) => (s.route ? [s.route[1], s.route[0]] : [s.lng, s.lat]);

  // Routenkarte: Länder, Route als Etappen (eine <path> pro Etappe), Häfen, Schiff
  function voyageMap(p) {
    const W = 720, H = 620, stops = p.stops;
    const coords = stops.flatMap((s) => [[s.lng, s.lat], anchorOf(s)]);
    const [lx0, lx1] = d3.extent(coords, (c) => c[0]), [ly0, ly1] = d3.extent(coords, (c) => c[1]);
    const box = { type: "MultiPoint", coordinates: [[lx0 - 2.6, ly0 - 1.4], [lx1 + 1.6, ly1 + 1.4]] };
    const projection = d3.geoMercator().fitExtent([[10, 10], [W - 10, H - 10]], box).clipExtent([[-4, -4], [W + 4, H + 4]]);
    const geo = d3.geoPath(projection).digits(1);
    const here = new Set(stops.map((s) => (findCountry(s.lng, s.lat) || {}).id).filter(Boolean));
    const near = world.filter((g) => {
      const [[a, b], [c, d]] = d3.geoBounds(g);
      return c >= lx0 - 12 && a <= lx1 + 12 && d >= ly0 - 10 && b <= ly1 + 10;
    });
    const land = near.map((g) => ({ cls: here.has(g.id) ? "here" : "land", d: geo(g) })).filter((x) => x.d && !x.d.includes("NaN"));
    const A = stops.map((s) => projection(anchorOf(s)));
    const P = stops.map((s) => projection([s.lng, s.lat]));
    const f = (n) => n.toFixed(1);
    const legEnds = p.loop ? [...A.slice(1), A[0]] : A.slice(1);
    const legs = legEnds.map((b, i) => {
      const a = A[i], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
      const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy) || 1;
      const bend = Math.min(60, len * 0.18);
      const cx = mx - (dy / len) * bend, cy = my + (dx / len) * bend;
      return `M${f(a[0])} ${f(a[1])}Q${f(cx)} ${f(cy)} ${f(b[0])} ${f(b[1])}`;
    });
    const LABEL = { r: [14, 4, "start"], l: [-14, 4, "end"], t: [0, -14, "middle"], b: [0, 22, "middle"] };
    return `
        <figure class="route-map" aria-labelledby="route-caption">
          <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Route map of the cruise: ${esc(stops.map((s) => s.name).join(", "))}">
            <defs><pattern id="sea-dots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" class="sea-dot"/></pattern></defs>
            <rect class="route-sea" width="${W}" height="${H}"/>
            <rect width="${W}" height="${H}" fill="url(#sea-dots)"/>
            ${land.map((x) => `<path class="${x.cls}" d="${x.d}"/>`).join("")}
            <g class="route-legs">${legs.map((d, i) => `<path class="route-leg-bg" d="${d}"/><path class="route-leg" data-leg="${i}" d="${d}"/>`).join("")}</g>
            ${stops.map((s, i) => (Math.hypot(P[i][0] - A[i][0], P[i][1] - A[i][1]) > 6 ? `<path class="route-tether" d="M${f(A[i][0])} ${f(A[i][1])}L${f(P[i][0])} ${f(P[i][1])}"/>` : "")).join("")}
            ${stops.map((s, i) => {
              const [lx, ly, anchor] = LABEL[s.label || "r"] || LABEL.r;
              return `<g class="route-port" data-port="${i}" transform="translate(${f(P[i][0])} ${f(P[i][1])})"><circle class="route-port-halo" r="15"/><circle class="route-port-dot" r="10"/><text class="route-port-num" dy=".35em">${i + 1}</text><text class="route-port-name" x="${lx}" y="${ly}" text-anchor="${anchor}">${esc(s.name)}</text></g>`;
            }).join("")}
            <g class="route-ship" transform="translate(${f(A[0][0])} ${f(A[0][1])})"><g class="route-ship-rot">${p.type === "roadtrip"
              ? `<path d="M13-6q3 0 3 3v6q0 3-3 3H-12q-3 0-3-3v-6q0-3 3-3z"/><path class="route-ship-deck" d="M5-4v8M-8-4v8"/>`
              : `<path d="M15 0 6-6H-11q-4 0-4 4v4q0 4 4 4H6z"/><path class="route-ship-deck" d="M-9-2.5H4M-9 2.5H4"/>`}</g></g>
          </svg>
          <figcaption id="route-caption" class="mono"><span>${stops.length} ${(THEMES[p.type] || THEMES.cruise).units} · ${new Set(stops.map((s) => s.country)).size} countries</span><a href="/#${p.slug}">Open on the big map →</a></figcaption>
        </figure>`;
  }

  function portCard(p, s, i) {
    const T = THEMES[p.type] || THEMES.cruise;
    const n = String(i + 1).padStart(2, "0");
    const [c1, c2] = s.colors || PALETTE[i % PALETTE.length];
    const recs = (s.recommend || []).filter(Boolean);
    const foods = (s.foods || []).map((x) => (typeof x === "string" ? { name: x } : x)).filter((x) => x && x.name).slice(0, 3);
    const ring = `${T.stamp} · ${s.name.toUpperCase()} · ${s.year || ""} · `;
    const own = s.story && places.find((q) => q.slug === s.story);
    return `
        <li class="port" id="${esc(s.slug)}" data-port="${i}">
          <article class="port-card" aria-labelledby="port-${i}-title">
            <div class="port-visual${s.image ? " has-photo" : ""}" style="--c1:${c1};--c2:${c2}">
              ${s.image ? `<img class="port-photo" src="/${esc(s.image)}" alt="${esc(s.imageAlt || s.name)}" loading="lazy" width="1200" height="750">` : ""}
              <span class="port-num" aria-hidden="true">${n}</span>
              ${s.image ? "" : `<svg class="port-icon" viewBox="0 0 64 64" aria-hidden="true">${PORT_ICONS[s.icon] || PORT_ICONS.sun}</svg>`}
              <svg class="port-stamp" viewBox="0 0 120 120" aria-hidden="true"><defs><path id="ring-${i}" d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1-88 0"/></defs><circle cx="60" cy="60" r="56"/><circle cx="60" cy="60" r="32"/><g class="port-stamp-ring"><text><textPath href="#ring-${i}" textLength="270">${esc(ring)}</textPath></text></g><text class="port-stamp-n" x="60" y="68" text-anchor="middle">${n}</text></svg>
              <svg class="port-waves" viewBox="0 0 2880 120" preserveAspectRatio="none" aria-hidden="true"><path d="${wave(360, 14, 60, 120)}"/><path d="${wave(480, 10, 78, 120)}"/></svg>
            </div>
            <div class="port-body">
              <p class="port-kicker mono">${T.unit} ${n} of ${String(p.stops.length).padStart(2, "0")} · ${esc(s.country)}${s.year ? ` · ${s.year}` : ""}</p>
              <h2 id="port-${i}-title">${esc(s.name)}</h2>
              ${s.paragraphs.map((t) => `<p>${esc(t)}</p>`).join("")}
              ${recs.length || foods.length ? `
              <div class="port-extras">
                ${recs.length ? `<div><h3 class="port-sub mono">Tips</h3><ul class="port-recs">${recs.map((r) => `<li>${esc(r)}</li>`).join("")}</ul></div>` : ""}
                ${foods.length ? `<div><h3 class="port-sub mono">What I ate</h3><ul class="port-foods">${foods.map((x) => `<li><strong>${esc(x.name)}</strong>${x.note ? `<span>${esc(x.note)}</span>` : ""}</li>`).join("")}</ul></div>` : ""}
              </div>` : ""}
              ${own ? `<a class="port-insta mono" href="/stories/${own.slug}/">→ My ${esc(own.date)} story from ${esc(own.name)}</a><br>` : ""}
              ${s.insta.length ? `<a class="port-insta mono" href="${esc(s.insta[0])}" target="_blank" rel="noopener">${icon("instagram")} ${esc(s.name)} on Instagram ↗</a>` : ""}
            </div>
          </article>
        </li>`;
  }

  return function cruisePage(p) {
    const T = THEMES[p.type] || THEMES.cruise;
    const road = p.type === "roadtrip";
    const url = `${SITE}/stories/${p.slug}/`;
    const stops = p.stops;
    const prev = places[(p.index - 1 + places.length) % places.length];
    const next = places[(p.index + 1) % places.length];
    const nearby = places.filter((q) => q !== p).sort((a, b) => distance(p, a) - distance(p, b)).slice(0, 3);
    const recs = (p.recommend || []).filter(Boolean);
    const seq = p.loop ? [...stops, stops[0]] : stops;
    const km = Math.round(seq.slice(1).reduce((sum, s, i) => sum + d3.geoDistance(anchorOf(seq[i]), anchorOf(s)) * 6371, 0) / 100) * 100;
    const years = [...new Set(stops.map((s) => s.year).filter(Boolean))];
    const countries = new Set(stops.map((s) => s.country)).size;
    const mail = `mailto:${profile.email}?subject=${encodeURIComponent(T.mail)}`;
    const ld = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "BlogPosting", "@id": `${url}#story`, headline: p.title, name: p.seoTitle.replace(/ – Aya Draganova$/, ""),
          description: p.description, url, mainEntityOfPage: url, inLanguage: "en", image: `${SITE}/${p.image || p.thumb || "images/og.png"}`,
          author: { "@type": "Person", "@id": `${SITE}/#aya`, name: profile.name, url: `${SITE}/` },
          publisher: { "@type": "Person", "@id": `${SITE}/#aya`, name: profile.name, url: `${SITE}/` },
          contentLocation: stops.map((s) => ({ "@type": "Place", name: `${s.name}, ${s.country}`, geo: { "@type": "GeoCoordinates", latitude: s.lat, longitude: s.lng } }))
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
    const [lead, ...rest] = p.paragraphs;
    const titleHtml = esc(p.title).replace(T.em, "<em>$1</em>");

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
  <link rel="stylesheet" href="/cruise.css?v=${V}">
  <script>document.documentElement.classList.add("js");</script>
</head>
<body class="cruise${road ? " is-road" : ""}">
${header()}

  <main id="main">
    <section class="voyage-hero${road ? " is-road" : ""}" aria-labelledby="voyage-title">
      <div class="voyage-sky" aria-hidden="true">
        <span class="sky-sun"></span>
        <span class="sky-stars"></span>
        <span class="sky-cloud c1"></span><span class="sky-cloud c2"></span><span class="sky-cloud c3"></span>
        <svg class="sky-gulls" viewBox="0 0 120 40"><path class="gull g1" d="M4 20q6-8 12 0q6-8 12 0"/><path class="gull g2" d="M60 10q5-6 10 0q5-6 10 0"/><path class="gull g3" d="M92 26q4-5 8 0q4-5 8 0"/></svg>
      </div>
${road ? `
      <div class="road-land" aria-hidden="true">
        <svg class="land-layer m1" viewBox="0 0 2880 200" preserveAspectRatio="none"><path d="${peaks(240, 120, 190, 200, 3)}"/></svg>
        <svg class="land-layer m2" viewBox="0 0 2880 200" preserveAspectRatio="none"><path d="${wave(720, 40, 120, 200)}"/></svg>
        <svg class="land-layer m3" viewBox="0 0 2880 120" preserveAspectRatio="none"><g>${trees(120)}</g></svg>
        <div class="road"><span class="road-line"></span></div>
        <div class="voyage-car-wrap"><svg class="voyage-car" viewBox="0 0 640 210">${CAR}</svg></div>
      </div>

` : `
      <div class="voyage-sea" aria-hidden="true">
        <svg class="sea-layer l1" viewBox="0 0 2880 200" preserveAspectRatio="none"><path d="${wave(480, 10, 40, 200)}"/></svg>
        <div class="voyage-ship-wrap">
          <svg class="voyage-ship" viewBox="0 0 640 200">${SHIP}</svg>
          <svg class="ship-wake" viewBox="0 0 300 40" preserveAspectRatio="none"><path d="M300 20C220 14 120 10 0 18M300 26C200 28 110 34 10 34"/></svg>
        </div>
        <svg class="sea-layer l2" viewBox="0 0 2880 200" preserveAspectRatio="none"><path d="${wave(360, 14, 60, 200)}"/></svg>
        <svg class="sea-layer l3" viewBox="0 0 2880 200" preserveAspectRatio="none"><path d="${wave(288, 12, 80, 200)}"/></svg>
        <span class="sea-glitter"></span>
      </div>

`}
      <div class="voyage-hero-text">
        <nav class="breadcrumbs mono" aria-label="Breadcrumb">
          <a href="/">Home</a><span aria-hidden="true">/</span><a href="/journal.html">Journal</a><span aria-hidden="true">/</span><span aria-current="page">${esc(p.name)}</span>
        </nav>
        <p class="eyebrow">${esc(p.name)} · ${years.join(" → ")}</p>
        <h1 id="voyage-title">${titleHtml}</h1>
        ${lead ? `<p class="voyage-lead">${esc(lead)}</p>` : ""}
        <dl class="voyage-stats">
          <div><dt>${T.units[0].toUpperCase() + T.units.slice(1)}</dt><dd data-count="${stops.length}">${stops.length}</dd></div>
          <div><dt>Countries</dt><dd data-count="${countries}">${countries}</dd></div>
          <div><dt>${T.dist}</dt><dd data-count="${km}">≈ ${km.toLocaleString("en")}</dd></div>
        </dl>
        <a class="voyage-cue mono" href="#voyage">${T.cue} <span aria-hidden="true">↓</span></a>
      </div>
    </section>

    <div class="voyage-wrap" id="voyage">
      ${rest.length ? `<div class="voyage-intro reader-body" data-reveal>${rest.map((t) => `<p>${esc(t)}</p>`).join("")}</div>` : ""}

      <section class="voyage-route" aria-label="${road ? "Stops" : "Ports of call"}">
        <div class="route-sticky">${voyageMap(p)}</div>
        <ol class="ports">${stops.map((s, i) => portCard(p, s, i)).join("")}
        </ol>
      </section>

      <div class="voyage-end">
        <p class="voyage-home mono" data-reveal${p.loop ? " data-final" : ""}>${esc(T.end(p))}</p>
        ${recs.length ? `
        <section class="reader-section" aria-labelledby="recs-title">
          <h2 class="eyebrow" id="recs-title">${T.tips}</h2>
          <ul class="recs">${recs.map((r) => `<li>${esc(r)}</li>`).join("")}</ul>
        </section>` : ""}
        ${p.insta.length ? `
        <section class="reader-insta" aria-label="On Instagram" data-insta="${esc(JSON.stringify(p.insta))}">
          <p class="eyebrow">On Instagram</p>
          <div class="insta-consent">
            <p>There are ${p.insta.length} Instagram posts for this story. They load from Instagram, which shares your IP address with Meta. <a href="/privacy.html">Privacy</a></p>
            <div class="insta-consent-actions">
              <button type="button" class="button" data-insta-load>Show ${p.insta.length} posts</button>
              <a class="insta-open mono" href="${esc(p.insta[0].url)}" target="_blank" rel="noopener">Open on Instagram ↗</a>
            </div>
          </div>
        </section>` : ""}

        <aside class="story-cta" aria-label="Stay in touch">
          <p class="story-cta-title">${T.cta}</p>
          <p>New trips show up on Instagram first. ${T.ctaText}</p>
          <div class="story-cta-actions">
            ${insta ? `<a class="button" href="${esc(insta.url)}" target="_blank" rel="noopener">${icon("instagram")} Follow ${esc(insta.handle || "on Instagram")}</a>` : ""}
            <a class="button button-ghost" href="${esc(mail)}">${icon("mail")} Email me a tip</a>
          </div>
        </aside>

        <section class="story-nearby" aria-labelledby="nearby-title">
          <h2 class="eyebrow" id="nearby-title">More stories nearby</h2>
          <ul class="nearby-list">
            ${nearby.map((q) => `<li><a href="/stories/${q.slug}/"><span class="nearby-name">${esc(q.title)}</span><span class="mono">${esc(q.country)} · ${esc(q.date)}</span></a></li>`).join("\n            ")}
          </ul>
        </section>

        <nav class="reader-nav story-pager" aria-label="More stories">
          <a href="/stories/${prev.slug}/"><span class="mono">← Previous</span><span>${esc(prev.name)}</span></a>
          <a href="/stories/${next.slug}/"><span class="mono">Next →</span><span>${esc(next.name)}</span></a>
        </nav>
      </div>
    </div>
  </main>

  <div class="voyage-progress" aria-hidden="true">
    <svg class="vp-sea" viewBox="0 0 2880 40" preserveAspectRatio="none"><path d="${wave(240, 5, 16, 40)}"/></svg>
    <span class="vp-track">${seq.map((s, i) => `<i style="left:${(i / Math.max(1, seq.length - 1)) * 100}%"></i>`).join("")}</span>
    ${road ? `<svg class="vp-ship vp-car" viewBox="0 0 640 210">${CAR}</svg>` : `<svg class="vp-ship" viewBox="0 0 640 200">${SHIP}</svg>`}
  </div>
${footer}

  <script src="/site.js?v=20261204" defer></script>
  <script src="/cruise.js?v=${V}" defer></script>
</body>
</html>
`;
  };
}
