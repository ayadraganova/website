// Vorlage für Reisen mit mehreren Stopps (places.js: type: "cruise" oder "roadtrip", stops: [...]).
// Wird von build.mjs benutzt. Animationen und Scroll-Logik: /cruise.css und /cruise.js

const V = "20261216"; // Versionsstempel für cruise.css / cruise.js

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
  dome: '<path d="M32 6v7"/><path d="M21 26a11 11 0 0 1 22 0"/><path d="M17 26h30M19 31h26"/><path d="M22 31v17M28 31v17M36 31v17M42 31v17"/><path d="M14 48h36M10 56h44"/>',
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

// Auto und Bus kommen aus /vehicles.js (gemeinsam mit der Startseite), siehe h.VEHICLES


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


// ---------- Nordische Szene (scene: "nordic"): Altstadt mit Turmspitzen, Kiefernwald, Herbstbäume ----------
// Altstadt-Silhouette wie in Tallinn oder Riga: Giebelhäuser, Kirchtürme mit spitzen Helmen, eine Kuppel
const SKY_ITEMS = [["h", 46, 40], ["h", 38, 52], ["s", 20, 70, 70], ["h", 52, 36], ["f", 40, 48], ["h", 34, 44], ["d", 44, 54], ["h", 40, 38],
  ["h", 48, 50], ["s", 16, 60, 96], ["h", 44, 34], ["h", 36, 46], ["f", 54, 40], ["h", 42, 52], ["s", 24, 84, 54], ["h", 50, 38], ["h", 38, 44]];
const skyline = (base) => {
  const total = SKY_ITEMS.reduce((a, it) => a + it[1], 0), k = 1440 / total;
  const half = (off) => {
    let x = off, pts = [];
    for (const [t, w0, h, sp = 0] of SKY_ITEMS) {
      const w = w0 * k, y = base - h;
      if (t === "h") pts.push([x, y], [x + w / 2, y - w * 0.42], [x + w, y]);
      else if (t === "f") pts.push([x, y], [x + w, y]);
      else if (t === "s") pts.push([x, y], [x + w * 0.18, y], [x + w / 2, y - sp], [x + w * 0.82, y], [x + w, y]);
      else if (t === "d") { pts.push([x, y]); for (let i = 0; i <= 8; i++) { const a = Math.PI - (i / 8) * Math.PI; pts.push([x + w / 2 + Math.cos(a) * w / 2, y - Math.sin(a) * w / 2]); if (i === 4) pts.push([x + w / 2, y - w / 2 - 14], [x + w / 2 + 1, y - w / 2]); } pts.push([x + w, y]); }
      x += w;
    }
    return pts;
  };
  const pts = [...half(0), ...half(1440)];
  return `M0 ${base}` + pts.map(([x, y]) => `L${x.toFixed(1)} ${y.toFixed(1)}`).join("") + `L2880 ${base}V200H0Z`;
};
// Kiefern als Zickzack
const pinesPath = (base, h0) => {
  const H = [26, 38, 30, 44, 24, 36, 48, 28, 40, 32, 46, 30, 42, 34];
  let d = `M0 200V${base}`, x = 0;
  for (let i = 0; x < 2880; i++) { const h = H[i % H.length] * h0, w = 11 + (H[i % H.length] % 7); d += `L${(x + w).toFixed(1)} ${(base - h).toFixed(1)}L${(x + 2 * w).toFixed(1)} ${base}`; x += 2 * w; }
  return `${d}V200Z`;
};
// Laubbäume in Herbstfarben (vier Farbgruppen), nahtlos über 2880 Einheiten
const AUTUMN = [[40, 30, 0], [120, 24, 1], [205, 34, 2], [290, 26, 3], [360, 30, 1], [450, 22, 0], [520, 32, 2], [610, 26, 3], [690, 30, 0], [780, 24, 2], [860, 34, 1], [950, 26, 3], [1030, 30, 0], [1110, 22, 2], [1190, 32, 1], [1280, 26, 3], [1360, 28, 0]];
const autumnTrees = (base) => [0, 1, 2, 3].map((c) => `<g class="leaf-c${c}">${[0, 1440].map((o) => AUTUMN.filter((t) => t[2] === c).map(([x, r]) =>
  `<circle cx="${x + o}" cy="${base - 14 - r}" r="${r}"/><circle cx="${x + o - r * 0.55}" cy="${base - 8 - r * 0.7}" r="${r * 0.7}"/><circle cx="${x + o + r * 0.6}" cy="${base - 8 - r * 0.65}" r="${r * 0.65}"/>`).join("")).join("")}</g>`).join("")
  + `<g class="trunks">${[0, 1440].map((o) => AUTUMN.map(([x]) => `<rect x="${x + o - 3}" y="${base - 22}" width="6" height="22"/>`).join("")).join("")}</g>`;

const THEMES = {
  cruise: {
    unit: "Port {n} of {total}", units: "{n} ports", unitsTitle: "Ports", stamp: "PORT OF CALL", cue: "Set sail", tips: "My first-cruise tips",
    cta: "Liked this voyage?", ctaText: "Been on a Caribbean cruise yourself? Send me your best tip.", mail: "Tip for my next cruise",
    end: (p, t) => t("⚓ {n} ports later: back home, already planning the next one.", { n: p.stops.length }), em: /(cruise|Kreuzfahrt|круиз|邮轮)/i, dist: "km port to port", section: "Ports of call"
  },
  roadtrip: {
    unit: "Stop {n} of {total}", units: "{n} stops", unitsTitle: "Stops", stamp: "ROAD TRIP", cue: "Hit the road", tips: "My road-trip tips",
    cta: "Liked this road trip?", ctaText: "Done this road trip yourself? Send me your best tip.", mail: "Tip for my next road trip",
    end: (p, t) => p.loop
      ? t("🚗 {n} stops later: back in {place}, already planning the next one.", { n: p.stops.length, place: p.stops[0].name })
      : t("🚗 {n} stops later: road trip done, already planning the next one.", { n: p.stops.length }),
    em: /(road trip|Roadtrip|с кола|自驾游)/i, dist: "km, straight line", section: "Stops"
  }
};

export function cruisePageFactory(h) {
  const { SITE, d3, world, findCountry, esc, json, icon, distance, pageHead, header, footer, scripts } = h;

  const anchorOf = (s) => (s.route ? [s.route[1], s.route[0]] : [s.lng, s.lat]);
  const vehicleOf = (p) => h.VEHICLES[p.vehicle] || h.VEHICLES.car;

  // Routenkarte: Länder, Route als Etappen (eine <path> pro Etappe), Häfen, Schiff bzw. Auto
  function voyageMap(p, L) {
    const { t } = L, T = THEMES[p.type] || THEMES.cruise;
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
    const countries = new Set(stops.map((s) => s.country)).size;
    // Verkehrsmittel pro Etappe: Fähre, wenn der Zielstopp by: "ferry" hat
    const modes = legs.map((_, i) => ((stops[i + 1] || stops[0]).by === "ferry" ? "ferry" : "road"));
    const hasFerry = p.type === "roadtrip" && modes.includes("ferry");
    const SHIP_TOP = `<path d="M15 0 6-6H-11q-4 0-4 4v4q0 4 4 4H6z"/><path class="route-ship-deck" d="M-9-2.5H4M-9 2.5H4"/>`;
    return `
        <figure class="route-map" aria-labelledby="route-caption">
          <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(t("Route map of the trip: {list}", { list: stops.map((s) => s.name).join(", ") }))}">
            <defs><pattern id="sea-dots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" class="sea-dot"/></pattern></defs>
            <rect class="route-sea" width="${W}" height="${H}"/>
            <rect width="${W}" height="${H}" fill="url(#sea-dots)"/>
            ${land.map((x) => `<path class="${x.cls}" d="${x.d}"/>`).join("")}
            <g class="route-legs">${legs.map((d, i) => `<path class="route-leg-bg${modes[i] === "ferry" ? " is-ferry" : ""}" d="${d}"/><path class="route-leg${modes[i] === "ferry" ? " is-ferry" : ""}" data-leg="${i}" data-mode="${modes[i]}" d="${d}"/>`).join("")}</g>
            ${stops.map((s, i) => (Math.hypot(P[i][0] - A[i][0], P[i][1] - A[i][1]) > 6 ? `<path class="route-tether" d="M${f(A[i][0])} ${f(A[i][1])}L${f(P[i][0])} ${f(P[i][1])}"/>` : "")).join("")}
            ${stops.map((s, i) => {
              const [lx, ly, anchor] = LABEL[s.label || "r"] || LABEL.r;
              return `<g class="route-port" data-port="${i}" transform="translate(${f(P[i][0])} ${f(P[i][1])})"><circle class="route-port-halo" r="15"/><circle class="route-port-dot" r="10"/><text class="route-port-num" dy=".35em">${i + 1}</text><text class="route-port-name" x="${lx}" y="${ly}" text-anchor="${anchor}">${esc(s.name)}</text></g>`;
            }).join("")}
            <g class="route-ship" transform="translate(${f(A[0][0])} ${f(A[0][1])})"><g class="route-ship-rot">${p.type !== "roadtrip" ? SHIP_TOP
              : hasFerry ? `<g class="rs-road">${vehicleOf(p).top}</g><g class="rs-ferry">${SHIP_TOP}</g>` : vehicleOf(p).top}</g></g>
          </svg>
          <figcaption id="route-caption" class="mono"><span>${esc(t(T.units, { n: stops.length }))} · ${esc(t("{n} countries", { n: countries }))}</span><a href="${L.base}#${p.slug}">${esc(t("Open on the big map →"))}</a></figcaption>
        </figure>`;
  }

  // Tag(e) im Hafen: "2025-12-21" oder "2025-12-21/2025-12-22" → "21 Dec 2025" / "21–22 Dec 2025" (je Sprache)
  function portDate(s, L) {
    if (!s.date) return s.year ? String(s.year) : "";
    const [a, b] = String(s.date).split("/").map((d) => new Date(`${d}T12:00:00Z`));
    const fmt = new Intl.DateTimeFormat(L.lang === "en" ? "en-GB" : L.lang, { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
    if (!b) return fmt.format(a);
    // Zwei Tage im selben Monat: nur den Tag als Spanne schreiben ("21–22 Dec 2025", "2025年12月21–22日")
    if (a.getUTCMonth() === b.getUTCMonth()) return fmt.formatToParts(b).map((x) => (x.type === "day" ? `${a.getUTCDate()}–${x.value}` : x.value)).join("");
    return fmt.formatRange(a, b);
  }

  function portCard(p, s, i, L, places) {
    const { t } = L, T = THEMES[p.type] || THEMES.cruise;
    const n = String(i + 1).padStart(2, "0");
    const [c1, c2] = s.colors || PALETTE[i % PALETTE.length];
    const recs = (s.recommend || []).filter(Boolean);
    const foods = (s.foods || []).map((x) => (typeof x === "string" ? { name: x } : x)).filter((x) => x && x.name).slice(0, 3);
    const when = portDate(s, L);
    const ring = `${t(T.stamp)} · ${s.name.toUpperCase()} · ${s.year || ""} · `;
    const own = s.story && places.find((q) => q.slug === s.story);
    return `
        <li class="port" id="${esc(s.slug)}" data-port="${i}">
          <article class="port-card" aria-labelledby="port-${i}-title">
            <div class="port-visual${s.image ? " has-photo" : ""}" style="--c1:${c1};--c2:${c2}">
              ${s.image ? `<img class="port-photo" src="/${esc(s.image)}" alt="${esc(s.imageAlt || s.name)}" loading="lazy" decoding="async" width="1200" height="750">` : ""}
              <span class="port-num" aria-hidden="true">${n}</span>
              ${s.image ? "" : `<svg class="port-icon" viewBox="0 0 64 64" aria-hidden="true">${PORT_ICONS[s.icon] || PORT_ICONS.sun}</svg>`}
              <svg class="port-stamp" viewBox="0 0 120 120" aria-hidden="true"><defs><path id="ring-${i}" d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1-88 0"/></defs><circle cx="60" cy="60" r="56"/><circle cx="60" cy="60" r="32"/><g class="port-stamp-ring"><text><textPath href="#ring-${i}" textLength="270">${esc(ring)}</textPath></text></g><text class="port-stamp-n" x="60" y="68" text-anchor="middle">${n}</text></svg>
              <svg class="port-waves" viewBox="0 0 2880 120" preserveAspectRatio="none" aria-hidden="true"><path d="${wave(360, 14, 60, 120)}"/><path d="${wave(480, 10, 78, 120)}"/></svg>
            </div>
            <div class="port-body">
              ${s.by === "ferry" && i > 0 ? `<p class="port-by mono">⛴ ${esc(t("Ferry from {place}", { place: p.stops[i - 1].name }))}</p>` : ""}
              <p class="port-kicker mono">${esc(t(T.unit, { n, total: String(p.stops.length).padStart(2, "0") }))} · ${esc(s.country)}${when ? ` · ${esc(when)}` : ""}</p>
              <h2 id="port-${i}-title">${esc(s.name)}</h2>
              ${s.paragraphs.map((x) => `<p>${esc(x)}</p>`).join("")}
              ${recs.length || foods.length ? `
              <div class="port-extras">
                ${recs.length ? `<div><h3 class="port-sub mono">${esc(t("Tips"))}</h3><ul class="port-recs">${recs.map((r) => `<li>${esc(r)}</li>`).join("")}</ul></div>` : ""}
                ${foods.length ? `<div><h3 class="port-sub mono">${esc(t("What I ate"))}</h3><ul class="port-foods">${foods.map((x) => `<li><strong>${esc(x.name)}</strong>${x.note ? `<span>${esc(x.note)}</span>` : ""}</li>`).join("")}</ul></div>` : ""}
              </div>` : ""}
              ${own ? `<a class="port-insta mono" href="${L.base}stories/${own.slug}/">${esc(t("→ My {date} story from {place}", { date: own.date, place: own.name }))}</a><br>` : ""}
              ${s.insta.length ? `<a class="port-insta mono" href="${esc(s.insta[0])}" target="_blank" rel="noopener">${icon("instagram")} ${esc(t("{place} on Instagram ↗", { place: s.name }))}</a>` : ""}
            </div>
          </article>
        </li>`;
  }

  return function cruisePage(p, L, places, alt) {
    const { t } = L, T = THEMES[p.type] || THEMES.cruise;
    const road = p.type === "roadtrip";
    const nordic = road && p.scene === "nordic";
    const pathPart = `stories/${p.slug}/`;
    const url = `${SITE}${L.base}${pathPart}`;
    const stops = p.stops;
    // Bildnachweise für fremde Titelbilder (stop.imageCredit), klein am Seitenende statt auf dem Bild
    const credits = stops.filter((s) => s.image && s.imageCredit);
    const prev = places[(p.index - 1 + places.length) % places.length];
    const next = places[(p.index + 1) % places.length];
    const nearby = places.filter((q) => q !== p).sort((a, b) => distance(p, a) - distance(p, b)).slice(0, 3);
    const recs = (p.recommend || []).filter(Boolean);
    const seq = p.loop ? [...stops, stops[0]] : stops;
    const km = Math.round(seq.slice(1).reduce((sum, s, i) => sum + d3.geoDistance(anchorOf(seq[i]), anchorOf(s)) * 6371, 0) / 100) * 100;
    const years = [...new Set(stops.map((s) => s.year).filter(Boolean))];
    const countries = new Set(stops.map((s) => s.country)).size;
    const mail = `mailto:${h.profile.email}?subject=${encodeURIComponent(t(T.mail))}`;
    const ld = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "BlogPosting", "@id": `${url}#story`, headline: p.title, name: p.seoTitle.replace(/ – Aya Draganova$/, ""),
          description: p.description, url, mainEntityOfPage: url, inLanguage: L.htmlLang, image: `${SITE}/${p.image || p.thumb || "images/og.png"}`,
          author: { "@type": "Person", "@id": `${SITE}/#aya`, name: h.profile.name, url: `${SITE}/` },
          publisher: { "@type": "Person", "@id": `${SITE}/#aya`, name: h.profile.name, url: `${SITE}/` },
          contentLocation: stops.map((s) => ({ "@type": "Place", name: `${s.name}, ${s.country}`, geo: { "@type": "GeoCoordinates", latitude: s.lat, longitude: s.lng } }))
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
    const [lead, ...rest] = p.paragraphs;
    const titleHtml = esc(p.title).replace(T.em, "<em>$1</em>");
    const locale = L.lang === "en" ? "en" : L.lang;

    return `<!DOCTYPE html>
<html lang="${L.htmlLang}">
${pageHead(L, { title: p.seoTitle, description: p.description, path: pathPart, ogType: "article", ogTitle: p.title, ld, alt, css: [`/cruise.css?v=${V}`] })}
<body class="cruise${road ? " is-road" : ""}${nordic ? " is-nordic" : ""}">
${header(L, alt)}

  <main id="main">
    <section class="voyage-hero${road ? " is-road" : ""}${nordic ? " is-nordic" : ""}" aria-labelledby="voyage-title">
      <div class="voyage-sky" aria-hidden="true">
        <span class="sky-sun"></span>
        <span class="sky-stars"></span>
        <span class="sky-cloud c1"></span><span class="sky-cloud c2"></span><span class="sky-cloud c3"></span>
        ${nordic ? `<span class="aurora"><i></i><i></i><i></i></span>` : ""}
        <svg class="sky-gulls" viewBox="0 0 120 40"><path class="gull g1" d="M4 20q6-8 12 0q6-8 12 0"/><path class="gull g2" d="M60 10q5-6 10 0q5-6 10 0"/><path class="gull g3" d="M92 26q4-5 8 0q4-5 8 0"/></svg>
      </div>
${road ? `
      <div class="road-land${nordic ? " is-nordic" : ""}" aria-hidden="true">${nordic ? `
        <svg class="land-layer n1" viewBox="0 0 2880 200" preserveAspectRatio="none"><path d="${skyline(200)}"/></svg>
        <svg class="land-layer n2" viewBox="0 0 2880 200" preserveAspectRatio="none"><path d="${pinesPath(200, 1.6)}"/></svg>
        <svg class="land-layer n3" viewBox="0 0 2880 120" preserveAspectRatio="none">${autumnTrees(120)}</svg>` : `
        <svg class="land-layer m1" viewBox="0 0 2880 200" preserveAspectRatio="none"><path d="${peaks(240, 120, 190, 200, 3)}"/></svg>
        <svg class="land-layer m2" viewBox="0 0 2880 200" preserveAspectRatio="none"><path d="${wave(720, 40, 120, 200)}"/></svg>
        <svg class="land-layer m3" viewBox="0 0 2880 120" preserveAspectRatio="none"><g>${trees(120)}</g></svg>`}
        <div class="road"><span class="road-line"></span></div>
        ${nordic ? `<div class="leaves">${Array.from({ length: 10 }, (_, i) => `<i style="--x:${(i * 37) % 100}%;--d:${6 + (i % 4) * 1.7}s;--t:${-(i * 1.3).toFixed(1)}s;--c:${i % 4}"></i>`).join("")}</div>` : ""}
        <div class="voyage-car-wrap is-${p.vehicle || "car"}"><svg class="voyage-car" viewBox="0 0 640 210">${vehicleOf(p).svg}</svg></div>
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
        <nav class="breadcrumbs mono" aria-label="${esc(t("Breadcrumb"))}">
          <a href="${L.base}">${esc(t("Home"))}</a><span aria-hidden="true">/</span><a href="${L.base}journal.html">${esc(t("Journal"))}</a><span aria-hidden="true">/</span><span aria-current="page">${esc(p.name)}</span>
        </nav>
        <p class="eyebrow">${esc(p.name)} · ${esc(stops.some((s) => s.date) && p.date ? p.date : years.join(" → "))}</p>
        <h1 id="voyage-title">${titleHtml}</h1>
        ${lead ? `<p class="voyage-lead">${esc(lead)}</p>` : ""}
        <dl class="voyage-stats">
          <div><dt>${esc(t(T.unitsTitle))}</dt><dd>${stops.length}</dd></div>
          <div><dt>${esc(t("Countries"))}</dt><dd>${countries}</dd></div>
          <div><dt>${esc(t(T.dist))}</dt><dd>≈ ${km.toLocaleString(locale)}</dd></div>
        </dl>
        <a class="voyage-cue mono" href="#voyage">${esc(t(T.cue))} <span aria-hidden="true">↓</span></a>
      </div>
    </section>

    <div class="voyage-wrap" id="voyage">
      ${rest.length ? `<div class="voyage-intro reader-body" data-reveal>${rest.map((x) => `<p>${esc(x)}</p>`).join("")}</div>` : ""}

      <section class="voyage-route" aria-label="${esc(t(T.section))}">
        <div class="route-sticky">${voyageMap(p, L)}</div>
        <ol class="ports">${stops.map((s, i) => portCard(p, s, i, L, places)).join("")}
        </ol>
      </section>

      <div class="voyage-end">
        <p class="voyage-home mono" data-reveal${p.loop ? " data-final" : ""}>${esc(T.end(p, t))}</p>
        ${recs.length ? `
        <section class="reader-section" aria-labelledby="recs-title">
          <h2 class="eyebrow" id="recs-title">${esc(t(T.tips))}</h2>
          <ul class="recs">${recs.map((r) => `<li>${esc(r)}</li>`).join("")}</ul>
        </section>` : ""}
        ${h.instaSection(p, L)}

        <aside class="story-cta" aria-label="${esc(t("Stay in touch"))}">
          <p class="story-cta-title">${esc(t(T.cta))}</p>
          <p>${esc(t("New trips show up on Instagram first."))} ${esc(t(T.ctaText))}</p>
          <div class="story-cta-actions">
            ${h.followButton(L)}
            <a class="button button-ghost" href="${esc(mail)}">${icon("mail")} ${esc(t("Email me a tip"))}</a>
          </div>
        </aside>

        <section class="story-nearby" aria-labelledby="nearby-title">
          <h2 class="eyebrow" id="nearby-title">${esc(t("More stories nearby"))}</h2>
          <ul class="nearby-list">
            ${nearby.map((q) => `<li><a href="${L.base}stories/${q.slug}/"><span class="nearby-name">${esc(q.title)}</span><span class="mono">${esc(q.country)} · ${esc(q.date)}</span></a></li>`).join("\n            ")}
          </ul>
        </section>

        <nav class="reader-nav story-pager" aria-label="${esc(t("More stories"))}">
          <a href="${L.base}stories/${prev.slug}/"><span class="mono">${esc(t("← Previous"))}</span><span>${esc(prev.name)}</span></a>
          <a href="${L.base}stories/${next.slug}/"><span class="mono">${esc(t("Next →"))}</span><span>${esc(next.name)}</span></a>
        </nav>
        ${credits.length ? `<p class="photo-credits">${esc(t("Photos"))}: ${credits.map((s) => `${esc(s.name)}: <a href="${esc(s.imageCredit.url)}" target="_blank" rel="noopener">${esc(s.imageCredit.author)}</a>, ${esc(s.imageCredit.license)}`).join(" · ")}</p>` : ""}
      </div>
    </div>
  </main>

  <div class="voyage-progress" aria-hidden="true">
    <svg class="vp-sea" viewBox="0 0 2880 40" preserveAspectRatio="none"><path d="${wave(240, 5, 16, 40)}"/></svg>
    <span class="vp-track">${seq.map((s, i) => `<i style="left:${(i / Math.max(1, seq.length - 1)) * 100}%"></i>`).join("")}</span>
    ${road && stops.some((s) => s.by === "ferry") ? `<svg class="vp-ship vp-ferry" viewBox="0 0 640 200">${SHIP}</svg>` : ""}
    ${road ? `<svg class="vp-ship vp-car is-${p.vehicle || "car"}" viewBox="0 0 640 210">${vehicleOf(p).svg}</svg>` : `<svg class="vp-ship" viewBox="0 0 640 200">${SHIP}</svg>`}
  </div>
${footer(L)}

${scripts(L, [`/cruise.js?v=${V}`])}
</body>
</html>
`;
  };
}
