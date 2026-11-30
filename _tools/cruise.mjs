// Vorlage für Reisen mit mehreren Häfen (places.js: type: "cruise", stops: [...]).
// Wird von build.mjs benutzt. Animationen und Scroll-Logik: /cruise.css und /cruise.js

const V = "20261201"; // Versionsstempel für cruise.css / cruise.js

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
  sun: '<circle cx="32" cy="32" r="11"/><path d="M32 8v6M32 50v6M8 32h6M50 32h6M15 15l4 4M45 45l4 4M49 15l-4 4M19 45l-4 4"/>'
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
    const legs = A.slice(1).map((b, i) => {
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
            <g class="route-ship" transform="translate(${f(A[0][0])} ${f(A[0][1])})"><g class="route-ship-rot"><path d="M15 0 6-6H-11q-4 0-4 4v4q0 4 4 4H6z"/><path class="route-ship-deck" d="M-9-2.5H4M-9 2.5H4"/></g></g>
          </svg>
          <figcaption id="route-caption" class="mono"><span>${stops.length} ports · ${new Set(stops.map((s) => s.country)).size} countries</span><a href="/#${p.slug}">Open on the big map →</a></figcaption>
        </figure>`;
  }

  function portCard(p, s, i) {
    const n = String(i + 1).padStart(2, "0");
    const [c1, c2] = s.colors || PALETTE[i % PALETTE.length];
    const recs = (s.recommend || []).filter(Boolean);
    const foods = (s.foods || []).map((x) => (typeof x === "string" ? { name: x } : x)).filter((x) => x && x.name).slice(0, 3);
    const ring = `PORT OF CALL · ${s.name.toUpperCase()} · ${s.year || ""} · `;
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
              <p class="port-kicker mono">Port ${n} of ${String(p.stops.length).padStart(2, "0")} · ${esc(s.country)}${s.year ? ` · ${s.year}` : ""}</p>
              <h2 id="port-${i}-title">${esc(s.name)}</h2>
              ${s.paragraphs.map((t) => `<p>${esc(t)}</p>`).join("")}
              ${recs.length || foods.length ? `
              <div class="port-extras">
                ${recs.length ? `<div><h3 class="port-sub mono">Tips</h3><ul class="port-recs">${recs.map((r) => `<li>${esc(r)}</li>`).join("")}</ul></div>` : ""}
                ${foods.length ? `<div><h3 class="port-sub mono">What I ate</h3><ul class="port-foods">${foods.map((x) => `<li><strong>${esc(x.name)}</strong>${x.note ? `<span>${esc(x.note)}</span>` : ""}</li>`).join("")}</ul></div>` : ""}
              </div>` : ""}
              ${s.insta.length ? `<a class="port-insta mono" href="${esc(s.insta[0])}" target="_blank" rel="noopener">${icon("instagram")} ${esc(s.name)} on Instagram ↗</a>` : ""}
            </div>
          </article>
        </li>`;
  }

  return function cruisePage(p) {
    const url = `${SITE}/stories/${p.slug}/`;
    const stops = p.stops;
    const prev = places[(p.index - 1 + places.length) % places.length];
    const next = places[(p.index + 1) % places.length];
    const nearby = places.filter((q) => q !== p).sort((a, b) => distance(p, a) - distance(p, b)).slice(0, 3);
    const recs = (p.recommend || []).filter(Boolean);
    const km = Math.round(stops.slice(1).reduce((sum, s, i) => sum + d3.geoDistance(anchorOf(stops[i]), anchorOf(s)) * 6371, 0) / 100) * 100;
    const years = [...new Set(stops.map((s) => s.year).filter(Boolean))];
    const countries = new Set(stops.map((s) => s.country)).size;
    const mail = `mailto:${profile.email}?subject=${encodeURIComponent(`Tip for my next cruise`)}`;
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
    const titleHtml = esc(p.title).replace(/(cruise)/i, "<em>$1</em>");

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
  <link rel="stylesheet" href="/style.css?v=20261201">
  <link rel="stylesheet" href="/cruise.css?v=${V}">
  <script>document.documentElement.classList.add("js");</script>
</head>
<body class="cruise">
${header()}

  <main id="main">
    <section class="voyage-hero" aria-labelledby="voyage-title">
      <div class="voyage-sky" aria-hidden="true">
        <span class="sky-sun"></span>
        <span class="sky-stars"></span>
        <span class="sky-cloud c1"></span><span class="sky-cloud c2"></span><span class="sky-cloud c3"></span>
        <svg class="sky-gulls" viewBox="0 0 120 40"><path class="gull g1" d="M4 20q6-8 12 0q6-8 12 0"/><path class="gull g2" d="M60 10q5-6 10 0q5-6 10 0"/><path class="gull g3" d="M92 26q4-5 8 0q4-5 8 0"/></svg>
      </div>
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

      <div class="voyage-hero-text">
        <nav class="breadcrumbs mono" aria-label="Breadcrumb">
          <a href="/">Home</a><span aria-hidden="true">/</span><a href="/journal.html">Journal</a><span aria-hidden="true">/</span><span aria-current="page">${esc(p.name)}</span>
        </nav>
        <p class="eyebrow">${esc(p.name)} · ${years.join(" → ")}</p>
        <h1 id="voyage-title">${titleHtml}</h1>
        ${lead ? `<p class="voyage-lead">${esc(lead)}</p>` : ""}
        <dl class="voyage-stats">
          <div><dt>Ports</dt><dd data-count="${stops.length}">${stops.length}</dd></div>
          <div><dt>Countries</dt><dd data-count="${countries}">${countries}</dd></div>
          <div><dt>km port to port</dt><dd data-count="${km}">≈ ${km.toLocaleString("en")}</dd></div>
        </dl>
        <a class="voyage-cue mono" href="#voyage">Set sail <span aria-hidden="true">↓</span></a>
      </div>
    </section>

    <div class="voyage-wrap" id="voyage">
      ${rest.length ? `<div class="voyage-intro reader-body" data-reveal>${rest.map((t) => `<p>${esc(t)}</p>`).join("")}</div>` : ""}

      <section class="voyage-route" aria-label="Ports of call">
        <div class="route-sticky">${voyageMap(p)}</div>
        <ol class="ports">${stops.map((s, i) => portCard(p, s, i)).join("")}
        </ol>
      </section>

      <div class="voyage-end">
        <p class="voyage-home mono" data-reveal>⚓ ${stops.length} ports later: back home, already planning the next one.</p>
        ${recs.length ? `
        <section class="reader-section" aria-labelledby="recs-title">
          <h2 class="eyebrow" id="recs-title">My first-cruise tips</h2>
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
          <p class="story-cta-title">Liked this voyage?</p>
          <p>New trips show up on Instagram first. Been on a Caribbean cruise yourself? Send me your best tip.</p>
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
    <span class="vp-track">${stops.map((s, i) => `<i style="left:${(i / Math.max(1, stops.length - 1)) * 100}%"></i>`).join("")}</span>
    <svg class="vp-ship" viewBox="0 0 640 200">${SHIP}</svg>
  </div>
${footer}

  <script src="/site.js?v=20261201" defer></script>
  <script src="/cruise.js?v=${V}" defer></script>
</body>
</html>
`;
  };
}
