(() => {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  // Flugzeug im Banner: bei "weniger Bewegung" gleich am Ziel zeigen
  const heroPlane = document.querySelector(".hero-plane");
  if (heroPlane && reduceMotion.matches && heroPlane.pauseAnimations) { heroPlane.setCurrentTime(12); heroPlane.pauseAnimations(); }
  const mobileQuery = window.matchMedia("(max-width: 720px)");
  const $ = (sel) => document.querySelector(sel);

  // Übersetzung (i18n/<sprache>.js setzt window.t; auf Englisch bleibt der Text, wie er ist)
  const tr = window.t || ((s, v) => (v ? String(s).replace(/\{(\w+)\}/g, (m, k) => (v[k] != null ? v[k] : m)) : s));
  const escapeHtml = (s = "") =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const slugify = (s) =>
    s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

  const fmtCoord = (lat, lng) =>
    `${Math.abs(lat).toFixed(2)}° ${lat >= 0 ? "N" : "S"} · ${Math.abs(lng).toFixed(2)}° ${lng >= 0 ? "E" : "W"}`;

  /* ---------------- Icons (Linienstil, 24er Raster) ---------------- */
  const ICONS = {
    instagram: '<rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.6" cy="6.4" r=".7" fill="currentColor" stroke="none"/>',
    facebook: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
    tiktok: '<path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3c.4 2.6 2.4 4.6 5 5"/>',
    linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
    github: '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>',
    youtube: '<path d="M22.5 6.4a2.8 2.8 0 0 0-2-2C18.8 4 12 4 12 4s-6.8 0-8.5.4a2.8 2.8 0 0 0-2 2A29 29 0 0 0 1 12a29 29 0 0 0 .5 5.6 2.8 2.8 0 0 0 2 2c1.7.4 8.5.4 8.5.4s6.8 0 8.5-.4a2.8 2.8 0 0 0 2-2A29 29 0 0 0 23 12a29 29 0 0 0-.5-5.6z"/><path d="m9.8 15.3 5.7-3.3-5.7-3.3z"/>',
    x: '<path d="M4 4l11.7 16H20L8.3 4z"/><path d="M4 20l6.8-6.8M20 4l-6.6 6.6"/>',
    pinterest: '<circle cx="12" cy="12" r="10"/><path d="M10.6 21.5l1.7-7.4"/><path d="M8.3 14.2C7.5 13.6 7 12.5 7 11.3 7 8.6 9.2 6.3 12.6 6.3c3 0 5.2 2 5.2 4.6 0 2.7-1.4 4.6-3.4 4.6-1.1 0-1.9-.8-1.7-1.9l.8-3.3"/>',
    mail: '<rect x="2.5" y="4.5" width="19" height="15" rx="2.5"/><path d="m3 6.5 9 6.5 9-6.5"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    arrowUpRight: '<path d="M7 17 17 7M8 7h9v9"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6"/>',
    moon: '<path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7z"/>'
  };
  const icon = (name) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ICONS.arrowUpRight}</svg>`;
  // Besondere Pins (Feld "marker" in places.js): Herz = Heimatland, Haus = Zuhause
  const MARKERS = {
    heart: '<path d="M12 20.5s-7.6-4.6-9.6-9.3C.9 7.7 3.1 4 6.8 4c2.2 0 3.7 1.2 5.2 3 1.5-1.8 3-3 5.2-3 3.7 0 5.9 3.7 4.4 7.2-2 4.7-9.6 9.3-9.6 9.3z"/>',
    home: '<path d="M2.8 11.2 12 3.6l9.2 7.6c.4.3.1.9-.4.9H19.5V20a1 1 0 0 1-1 1h-4v-6h-5v6h-4a1 1 0 0 1-1-1v-7.9H3.2c-.5 0-.8-.6-.4-.9z"/>',
    ship: '<path d="M2.5 13.5h19l-2.7 5a2 2 0 0 1-1.8 1H7a2 2 0 0 1-1.8-1zM5.5 12.5v-2.8a1 1 0 0 1 1-1h11a1 1 0 0 1 1 1v2.8zM9.5 7.7V5.2a1 1 0 0 1 1-1h3.5v3.5z"/>',
    car: '<path d="M2.5 16.5v-4c0-1 .6-1.8 1.6-2.1l1.9-.5 2.1-3.7A2 2 0 0 1 9.8 5h4.4a2 2 0 0 1 1.7 1.2l2.1 3.7 1.9.5c1 .3 1.6 1.1 1.6 2.1v4z"/><circle cx="7.3" cy="17.6" r="2.4"/><circle cx="16.7" cy="17.6" r="2.4"/>',
    bus: '<path fill-rule="evenodd" d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5V17a1 1 0 0 1-1 1h-1.2a2.3 2.3 0 0 1-4.6 0h-2.4a2.3 2.3 0 0 1-4.6 0H5a1 1 0 0 1-1-1zM6.5 6v5h11V6z"/>'
  };
  const markerIcon = (name, cls = "marker-icon") =>
    MARKERS[name] ? `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${MARKERS[name]}</svg>` : "";

  /* ---------------- Daten ---------------- */
  // Kleiner TopoJSON-Decoder (ersetzt topojson-client, der nur dafür geladen wurde)
  const topoFeatures = (topo, object) => {
    const [sx, sy] = topo.transform.scale, [tx, ty] = topo.transform.translate;
    const arcs = topo.arcs.map((arc) => {
      let x = 0, y = 0;
      return arc.map(([dx, dy]) => { x += dx; y += dy; return [x * sx + tx, y * sy + ty]; });
    });
    const ring = (ids) => {
      const pts = [];
      ids.forEach((i, n) => {
        const a = i < 0 ? arcs[~i].slice().reverse() : arcs[i];
        pts.push(...(n ? a.slice(1) : a));
      });
      return pts;
    };
    return {
      type: "FeatureCollection",
      features: object.geometries.map((g) => ({
        type: "Feature",
        id: g.id,
        properties: g.properties || {},
        geometry: g.type === "Polygon"
          ? { type: "Polygon", coordinates: g.arcs.map(ring) }
          : g.type === "MultiPolygon"
            ? { type: "MultiPolygon", coordinates: g.arcs.map((poly) => poly.map(ring)) }
            : null
      }))
    };
  };
  const world = topoFeatures(WORLD_TOPO, WORLD_TOPO.objects.countries);
  world.features = world.features.filter((f) => f.id !== "010"); // ohne Antarktis

  // Land zu jedem Ort automatisch finden (auch knapp an der Küste)
  const findCountry = (lng, lat) => {
    const offsets = [[0, 0], [.3, 0], [-.3, 0], [0, .3], [0, -.3], [.8, 0], [-.8, 0], [0, .8], [0, -.8], [1.5, 1.5], [-1.5, -1.5], [1.5, -1.5], [-1.5, 1.5]];
    for (const [dx, dy] of offsets) {
      const hit = world.features.find((f) => d3.geoContains(f, [lng + dx, lat + dy]));
      if (hit) return hit;
    }
    return null;
  };

  places.forEach((p, i) => {
    p.index = i;
    p.slug = p.slug || slugify(p.name);
    p.feature = findCountry(p.lng, p.lat);
    p.stops = (p.stops || []).map((s) => ({ ...s, slug: s.slug || slugify(s.name), anchor: s.route ? [s.route[1], s.route[0]] : [s.lng, s.lat] }));
    p.paragraphs = (p.text || "").split(/\n\n+/).filter(Boolean);
    const first = p.paragraphs[0] || "";
    p.excerpt = first.length > 140 ? first.slice(0, first.lastIndexOf(" ", 136)) + " …" : first;
  });

  // Länder ohne Bericht (aus places.js) über ihren Namen finden
  const ALIASES = {
    "usa": "united states of america", "us": "united states of america", "united states": "united states of america", "america": "united states of america",
    "uk": "united kingdom", "england": "united kingdom", "scotland": "united kingdom", "wales": "united kingdom", "great britain": "united kingdom", "britain": "united kingdom",
    "czech republic": "czechia", "bosnia and herzegovina": "bosnia and herz.", "bosnia": "bosnia and herz.",
    "dominican republic": "dominican rep.", "north macedonia": "macedonia", "eswatini": "eswatini", "swaziland": "eswatini",
    "ivory coast": "côte d'ivoire", "cote d'ivoire": "côte d'ivoire", "turkiye": "turkey", "türkiye": "turkey",
    "holland": "netherlands", "the netherlands": "netherlands", "burma": "myanmar", "vatican city": "vatican", "holy see": "vatican",
    "uae": "united arab emirates", "korea": "south korea", "republic of korea": "south korea",
    "central african republic": "central african rep.", "south sudan": "s. sudan", "equatorial guinea": "eq. guinea",
    "solomon islands": "solomon is.", "democratic republic of the congo": "dem. rep. congo", "dr congo": "dem. rep. congo",
    "republic of the congo": "congo", "east timor": "timor-leste", "cabo verde": "cape verde"
  };
  const norm = (s) => s.toLowerCase().trim();
  const byName = new Map(world.features.map((f) => [norm(f.properties.name), f]));
  const extraNames = typeof visitedCountries !== "undefined" ? visitedCountries : [];
  const extraFeatures = extraNames
    .map((n) => {
      const f = byName.get(ALIASES[norm(n)] || norm(n));
      if (!f) console.warn(`visitedCountries: "${n}" wurde auf der Karte nicht gefunden.`);
      return f;
    })
    .filter(Boolean);

  const visitedIds = new Set([
    ...places.map((p) => p.feature && p.feature.id),
    // Kreuzfahrt: alle Häfen zählen als besuchte Länder
    ...places.flatMap((p) => p.stops.map((s) => { const f = findCountry(s.lng, s.lat); return f && f.id; })),
    ...extraFeatures.map((f) => f.id)
  ].filter(Boolean));

  // Fortschritt wie bei Been: besuchte Länder von 195 (193 UN-Mitglieder + Vatikan + Palästina)
  const TOTAL_COUNTRIES = 195;
  const visitedCount = visitedIds.size;
  const pct = (visitedCount / TOTAL_COUNTRIES) * 100;
  $("#stat-places").textContent = places.length;
  $("#stat-countries").textContent = visitedCount;
  $("#stat-pct").textContent = pct > 0 && pct < 1 ? "<1" : Math.round(pct);
  // Reisepass im Hero: dieselben Zahlen an weiteren Stellen
  for (const [sel, val] of [["#stat-countries-big", visitedCount], ["#passport-no", visitedCount], ["#stat-togo", Math.max(TOTAL_COUNTRIES - visitedCount, 0)]]) {
    const el = $(sel);
    if (el) el.textContent = val;
  }
  $("#progress-bar").setAttribute("aria-valuenow", visitedCount);
  $("#progress-bar").setAttribute("aria-valuetext", tr("{n} of {total} countries", { n: visitedCount, total: TOTAL_COUNTRIES }));
  // Textliste aller besuchten Länder (Barrierefreiheit: die Karte zeigt das nur über Farbe)
  const PRETTY = {
    "bosnia and herz.": "Bosnia and Herzegovina", "dominican rep.": "Dominican Republic", "cayman is.": "Cayman Islands",
    "macedonia": "North Macedonia", "united states of america": "United States", "czechia": "Czechia",
    "vatican": "Vatican City", "central african rep.": "Central African Republic", "dem. rep. congo": "DR Congo"
  };
  const visitedNames = world.features
    .filter((f) => visitedIds.has(f.id))
    .map((f) => PRETTY[norm(f.properties.name)] || f.properties.name)
    .sort((a, b) => a.localeCompare(b, "en"));
  $("#visited-count").textContent = visitedNames.length;
  $("#visited-countries").innerHTML = visitedNames.map((n) => `<li>${escapeHtml(n)}</li>`).join("");
  requestAnimationFrame(() => { $("#progress-fill").style.width = `${Math.max(pct, visitedCount ? 1.5 : 0)}%`; });
  $("#year").textContent = new Date().getFullYear();

  /* ---------------- Über mich ---------------- */
  const portrait = $("#portrait");
  portrait.innerHTML = profile.photo
    ? `<img src="${escapeHtml(profile.photo)}" alt="${escapeHtml(tr("Portrait of {name}", { name: profile.name }))}" width="1000" height="1000" loading="lazy">`
    : `<div class="portrait-monogram"><img class="theme-light-only" src="images/logo.png" alt="Aya Draganova logo" width="1024" height="700" loading="lazy"><img class="theme-dark-only" src="images/logo-dark.png" alt="" width="1024" height="700" loading="lazy"></div>`;
  portrait.classList.toggle("has-photo", Boolean(profile.photo));
  portrait.insertAdjacentHTML("beforeend", `<figcaption class="mono"><span>${escapeHtml(profile.name)}</span><span>ayadraganova.pink</span></figcaption>`);

  // *Wort* im Einstiegssatz wird rosa hervorgehoben
  $("#about-intro").innerHTML = escapeHtml(profile.intro || "").replace(/\*([^*]+)\*/g, "<em>$1</em>");
  $("#about-bio").innerHTML = (profile.bio || []).map((t) => `<p>${escapeHtml(t)}</p>`).join("");
  $("#facts").innerHTML = (profile.facts || [])
    .filter((f) => f.value)
    .map((f) => `<div><dt>${escapeHtml(f.label)}</dt><dd>${escapeHtml(f.value)}</dd></div>`)
    .join("");

  const links = [
    ...(profile.socials || []).filter((s) => s.url),
    { network: "mail", label: tr("Email"), handle: profile.email, url: `mailto:${profile.email}` }
  ];

  $("#socials").innerHTML = links
    .map((s) => {
      const external = !s.url.startsWith("mailto:");
      return `<li><a class="social" href="${escapeHtml(s.url)}"${external ? ' target="_blank" rel="noopener"' : ""}>
        <span class="social-icon">${icon(s.network)}</span>
        <span class="social-text"><strong>${escapeHtml(s.label)}</strong>${s.handle ? `<span>${escapeHtml(s.handle)}</span>` : ""}</span>
        <span class="social-arrow">${icon("arrowUpRight")}</span>
      </a></li>`;
    })
    .join("");

  $("#footer-socials").innerHTML = links
    .filter((s) => s.network !== "mail")
    .map((s) => `<li><a href="${escapeHtml(s.url)}" target="_blank" rel="noopener" aria-label="${escapeHtml(s.label)}">${icon(s.network)}</a></li>`)
    .join("");

  /* ---------------- Karte ---------------- */
  const mapEl = $("#map");
  let W = 960, H = 520, k = 1;
  let mapEngaged = false;  // Mausrad-Zoom freigeschaltet?
  let active = null;       // Ort mit offener Vorschau
  let readerPlace = null;  // Ort im offenen Bericht

  const projection = d3.geoMercator();
  const path = d3.geoPath(projection);
  const svg = d3.select(mapEl).append("svg");
  const layer = svg.append("g");


  const countries = layer.append("g")
    .selectAll("path")
    .data(world.features)
    .join("path")
    .attr("class", (d) => "country" + (visitedIds.has(d.id) ? " is-visited" : ""));
  countries.filter((d) => visitedIds.has(d.id)).raise(); // Rand besuchter Länder liegt oben

  // Mit der Maus über einem besuchten Land: kleines Schild mit Flagge und Name.
  // Flaggen liegen lokal in images/flags (kein Emoji: Windows zeigt dort nur zwei Buchstaben).
  // Der Pfad geht von script.js aus, damit er auch unter /de/, /bg/ und /zh/ stimmt.
  const flagCodes = window.FLAG_CODES || {};
  const flagBase = new URL("images/flags/", (document.querySelector("script[src*='script.js']") || {}).src || location.href);
  const lang = document.documentElement.lang || "en";
  let regionNames = null;
  try { regionNames = new Intl.DisplayNames([lang], { type: "region" }); } catch (_) { /* alter Browser: englischer Name */ }
  const countryLabel = (d) => {
    const code = flagCodes[d.id || d.properties.name];
    let name = null;
    if (code && regionNames) { try { name = regionNames.of(code.toUpperCase()); } catch (_) { /* unbekannter Code */ } }
    return { code, name: name || PRETTY[norm(d.properties.name)] || d.properties.name };
  };
  const tip = document.createElement("div");
  tip.className = "map-tooltip";
  tip.setAttribute("aria-hidden", "true"); // die Liste der besuchten Länder liefert das als Text
  tip.innerHTML = `<img alt="" width="24" height="18" decoding="async"><span></span>`;
  mapEl.parentNode.appendChild(tip);
  const tipImg = tip.querySelector("img"), tipName = tip.querySelector("span");
  let tipFor = null;
  const hideTip = () => { tip.classList.remove("is-visible"); tipFor = null; };
  // f = Land (Feature). Länder, in denen ich nicht war, bekommen kein Schild.
  const showTip = (e, f) => {
    if (e.pointerType !== "mouse" || e.buttons) return; // nicht beim Ziehen der Karte
    if (!f || !visitedIds.has(f.id)) return;
    if (tipFor === f) return;
    tipFor = f;
    const { code, name } = countryLabel(f);
    tipImg.hidden = !code;
    if (code) tipImg.src = new URL(`${code}.svg`, flagBase).href;
    tipName.textContent = name;
    tip.classList.add("is-visible");
    moveTip(e);
  };
  const moveTip = (e) => {
    if (e.pointerType !== "mouse" || !tipFor) return;
    const box = mapEl.parentNode.getBoundingClientRect();
    const x = e.clientX - box.left, y = e.clientY - box.top;
    const w = tip.offsetWidth, h = tip.offsetHeight;
    // rechts unter der Maus, am Kartenrand nach links bzw. oben ausweichen
    const left = x + 14 + w > box.width - 8 ? x - 14 - w : x + 14;
    const top = y + 18 + h > box.height - 8 ? y - 12 - h : y + 18;
    tip.style.transform = `translate(${Math.round(left)}px, ${Math.round(top)}px)`;
  };
  countries
    .on("pointerenter", (e, d) => showTip(e, d))
    .on("pointermove", moveTip)
    .on("pointerleave", (e, d) => { if (tipFor === d) hideTip(); });
  mapEl.addEventListener("pointerdown", hideTip);
  mapEl.addEventListener("pointerleave", hideTip);

  // Reisen mit mehreren Häfen (Kreuzfahrt): gestrichelte Route mit kleinen Punkten für die Häfen
  const cruises = places.filter((p) => p.stops.length > 1);
  const routeLayer = layer.append("g").attr("class", "cruise-routes").attr("aria-hidden", "true");
  const routePaths = routeLayer.selectAll("path").data(cruises).join("path").attr("class", "cruise-route");
  const routeLine = d3.line().curve(d3.curveCatmullRom.alpha(0.5));

  const pins = layer.append("g")
    .selectAll("g")
    .data(places)
    .join("g")
    .attr("class", "pin")
    .attr("tabindex", 0)
    .attr("role", "button")
    .attr("aria-haspopup", "dialog")
    .attr("aria-label", (d) => `${d.name}, ${d.country}: ${d.title}`);

  // Über dem Pin: Flagge vom Land des Orts. Beim Wechsel vom Land auf den Pin
  // feuert erst pointerleave am Land, darum hier neu setzen.
  pins
    .on("pointerenter.tip", (e, d) => { tipFor = null; showTip(e, d.feature); })
    .on("pointermove.tip", moveTip)
    .on("pointerleave.tip", hideTip);
  pins.append("circle").attr("class", "pin-hit").attr("r", 22);
  pins.append("circle").attr("class", "pin-halo").attr("r", 7);
  pins.append("circle").attr("class", "pin-dot").attr("r", 5.5);
  // Besondere Orte (Feld "marker"): Stecknadel mit Herz bzw. Haus, Spitze genau auf dem Ort
  const marked = pins.filter((d) => MARKERS[d.marker]).classed("has-marker", true);
  marked.raise(); // besondere Pins liegen über den normalen Punkten
  const badge = marked.append("g").attr("class", "pin-badge");
  badge.append("path").attr("class", "pin-drop").attr("d", "M0 0C-3.5-6-11-10.5-11-18.5a11 11 0 1 1 22 0C11-10.5 3.5-6 0 0z");
  badge.append("g").attr("class", "pin-glyph").attr("transform", "translate(-6.6 -25.1) scale(.55)").html((d) => MARKERS[d.marker]);
  pins.append("text").attr("class", "pin-label").attr("y", (d) => (MARKERS[d.marker] ? -38 : -16)).text((d) => d.name);

  // Nahe Pins (z.B. über Europa) werden zu einer Zahl zusammengefasst; ein Klick darauf zoomt hinein.
  // Beim Hineinzoomen lösen sich die Gruppen auf.
  const clusterLayer = layer.append("g").attr("class", "clusters");
  function updateClusters() {
    const sel = active || readerPlace;
    const CLUSTER_PX = mobileQuery.matches ? 30 : 26;
    let groups = [];
    {
      const pts = places.map((d) => ({ d, xy: projection([d.lng, d.lat]) }));
      const free = pts.filter((p) => !MARKERS[p.d.marker] && p.d !== sel);
      const used = new Set();
      free.forEach((p) => {
        if (used.has(p)) return;
        const near = free.filter((q) => !used.has(q) && Math.hypot((q.xy[0] - p.xy[0]) * k, (q.xy[1] - p.xy[1]) * k) < CLUSTER_PX);
        if (near.length < 2) return;
        near.forEach((q) => used.add(q));
        groups.push({
          members: near.map((q) => q.d),
          x: near.reduce((a, q) => a + q.xy[0], 0) / near.length,
          y: near.reduce((a, q) => a + q.xy[1], 0) / near.length
        });
      });
    }
    const clustered = new Set(groups.flatMap((g) => g.members));
    pins.classed("is-clustered", (d) => clustered.has(d)).attr("tabindex", (d) => (clustered.has(d) ? -1 : 0));
    clusterLayer.selectAll("g.cluster")
      .data(groups)
      .join((enter) => {
        const g = enter.append("g").attr("class", "cluster").attr("tabindex", 0).attr("role", "button");
        g.append("circle").attr("class", "cluster-hit").attr("r", 22);
        g.append("circle").attr("class", "cluster-dot").attr("r", 13);
        g.append("text").attr("class", "cluster-count").attr("dy", ".35em");
        g.on("click", (e, c) => { e.stopPropagation(); zoomToCluster(c); })
          .on("keydown", (e, c) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); zoomToCluster(c); } });
        return g;
      })
      .attr("transform", (c) => `translate(${c.x},${c.y}) scale(${1 / k})`)
      .attr("aria-label", (c) => tr("{n} stories: {list}. Zoom in", { n: c.members.length, list: c.members.map((m) => m.name).join(", ") }))
      .select("text").text((c) => c.members.length);
  }
  function zoomToCluster(c) {
    const xs = c.members.map((m) => projection([m.lng, m.lat]));
    const [x0, x1] = d3.extent(xs, (p) => p[0]), [y0, y1] = d3.extent(xs, (p) => p[1]);
    const span = Math.max(x1 - x0, y1 - y0, 1);
    const scale = Math.min(24, Math.max(k * 2, (Math.min(W, H) * 0.6) / span));
    animate(svg, 650).call(zoom.transform, d3.zoomIdentity.translate(W / 2, H / 2).scale(scale).translate(-(x0 + x1) / 2, -(y0 + y1) / 2));
  }

  const placePins = () => {
    pins.attr("transform", (d) => {
      const [x, y] = projection([d.lng, d.lat]);
      return `translate(${x},${y}) scale(${1 / k})`;
    });
    updateClusters();
  };

  const zoom = d3.zoom()
    .scaleExtent([1, 24])
    // Mausrad zoomt erst, nachdem man in die Karte geklickt hat (oder mit Strg/⌘ bzw.
    // Trackpad-Pinch). Touch braucht zwei Finger. So bleibt die Seite normal scrollbar.
    .filter((e) => {
      if (e.type === "wheel") return mapEngaged || e.ctrlKey || e.metaKey;
      if (e.type === "touchstart") return e.touches.length > 1;
      return !e.button;
    })
    .on("zoom", (e) => {
      k = e.transform.k;
      layer.attr("transform", e.transform);
      placePins();
      positionPopup();
    });

  svg.call(zoom);

  const layout = () => {
    W = Math.max(280, mapEl.clientWidth);
    H = Math.max(240, mapEl.clientHeight);
    const pad = Math.min(W, H) * 0.03;
    // Rechteck von 58° S bis 80° N füllen (wie bei Been); die äußerste Arktis wird abgeschnitten
    projection.fitExtent([[pad, pad], [W - pad, H - pad]], { type: "MultiPoint", coordinates: [[-180, -58], [180, 80]] });
    svg.attr("viewBox", `0 0 ${W} ${H}`).attr("width", W).attr("height", H);
    countries.attr("d", path);
    routePaths.attr("d", (p) => routeLine([...p.stops, ...(p.loop ? [p.stops[0]] : [])].map((s) => projection(s.anchor))));
    zoom.extent([[0, 0], [W, H]]).translateExtent([[0, 0], [W, H]]);
    placePins();
  };
  layout();

  const animate = (sel, ms = 900) => (reduceMotion.matches ? sel : sel.transition().duration(ms).ease(d3.easeCubicInOut));

  // Zoomziel: Ort leicht unterhalb der Mitte, damit die Vorschau darüber Platz hat
  const targetFor = (p) => {
    const [x, y] = projection([p.lng, p.lat]);
    const scale = Math.max(k, p.stops.length > 1 ? 2.6 : 4); // Kreuzfahrt: weiter weg, damit die Route passt
    const offsetY = mobileQuery.matches ? -H * 0.18 : H * 0.12;
    return d3.zoomIdentity.translate(W / 2, H / 2 + offsetY).scale(scale).translate(-x, -y);
  };
  const flyTo = (p) => animate(svg).call(zoom.transform, targetFor(p));

  // Startansicht: auf breiten Bildschirmen die ganze Welt. Auf schmalen (Handy)
  // wird so weit gezoomt, dass die Karte die Höhe füllt – zentriert auf die Orte.
  const home = () => {
    const [[x0, y0], [x1, y1]] = [projection([-180, 80]), projection([180, -58])];
    const xs = places.map((p) => projection([p.lng, p.lat])[0]);
    const span = xs.length > 1 ? Math.max(...xs) - Math.min(...xs) : 0;
    const fitHeight = (H * 0.82) / (y1 - y0);
    const fitPins = span ? (W * 0.84) / span : fitHeight; // alle Pins bleiben sichtbar
    const scale = Math.min(Math.max(Math.min(fitHeight, fitPins), 1), 3.2);
    if (scale <= 1.05) return d3.zoomIdentity;
    const cx = xs.length ? (Math.min(...xs) + Math.max(...xs)) / 2 : (x0 + x1) / 2;
    return d3.zoomIdentity.translate(W / 2, H / 2).scale(scale).translate(-cx, -(y0 + y1) / 2);
  };

  let lastSize = `${mapEl.clientWidth}x${mapEl.clientHeight}`;
  new ResizeObserver(() => {
    const size = `${mapEl.clientWidth}x${mapEl.clientHeight}`;
    if (size === lastSize) return;
    lastSize = size;
    layout();
    const focus = active || readerPlace;
    svg.call(zoom.transform, focus ? targetFor(focus) : home());
  }).observe(mapEl);

  document.querySelectorAll("[data-zoom]").forEach((btn) =>
    btn.addEventListener("click", () => {
      const action = btn.dataset.zoom;
      if (action === "in") animate(svg, 450).call(zoom.scaleBy, 1.8);
      if (action === "out") animate(svg, 450).call(zoom.scaleBy, 1 / 1.8);
      if (action === "reset") {
        closePopup();
        animate(svg).call(zoom.transform, home());
      }
    })
  );

  // Ein Klick in die Karte schaltet das Zoomen per Mausrad frei, bis die Maus die Karte verlässt
  mapEl.addEventListener("pointerdown", () => { mapEngaged = true; });
  mapEl.addEventListener("pointerleave", () => { mapEngaged = false; });

  /* ---------------- Vorschau-Popup ---------------- */
  const popup = $("#popup");

  function positionPopup() {
    if (!active || popup.hidden) return;
    if (mobileQuery.matches) { popup.style.transform = "none"; return; }
    const t = d3.zoomTransform(svg.node());
    const [px, py] = projection([active.lng, active.lat]);
    const x = t.applyX(px), y = t.applyY(py);
    const w = popup.offsetWidth, h = popup.offsetHeight, gap = 20, m = 16;
    const left = Math.min(Math.max(x - w / 2, m), W - w - m);
    let top = y - h - gap;
    if (top < m) top = Math.min(y + gap, H - h - m);
    popup.style.transform = `translate(${left}px, ${top}px)`;
  }

  function markSelection() {
    const sel = active || readerPlace;
    pins.classed("is-selected", (d) => d === sel);
    if (sel) pins.filter((d) => d === sel).raise();
    countries.classed("is-active", (d) => !!(sel && sel.feature && d.id === sel.feature.id));
    routePaths.classed("is-active", (p) => p === sel);
    updateClusters();
  }

  function openPopup(p, { focus = false } = {}) {
    active = p;
    popup.innerHTML = `
      ${p.image ? `<img class="popup-image" src="${escapeHtml(p.image)}" alt="" loading="lazy" width="640" height="360">` : ""}
      <div class="popup-body">
        <div class="popup-meta"><span class="mono">${escapeHtml(p.country)}</span><span class="mono">${escapeHtml(p.date)}</span></div>
        <h3 id="popup-title">${escapeHtml(p.title)}</h3>
        ${p.excerpt ? `<p>${escapeHtml(p.excerpt)}</p>` : ""}
        <button type="button" class="button" data-read>${escapeHtml(tr("Read the story"))} ${icon("arrow")}</button>
      </div>
      <button type="button" class="icon-button popup-close" data-close aria-label="${escapeHtml(tr("Close preview"))}">${icon("close")}</button>`;
    popup.hidden = false;
    // Einblend-Animation bei jedem Öffnen neu starten
    popup.style.animation = "none"; void popup.offsetWidth; popup.style.animation = "";
    popup.querySelector("[data-read]").addEventListener("click", () => openReader(p));
    popup.querySelector("[data-close]").addEventListener("click", () => closePopup({ returnFocus: true }));
    markSelection();
    positionPopup();
    flyTo(p);
    if (focus) popup.querySelector("[data-read]").focus({ preventScroll: true });
  }

  function closePopup({ returnFocus = false } = {}) {
    if (!active) return;
    const was = active;
    active = null;
    popup.hidden = true;
    markSelection();
    if (returnFocus) pins.filter((d) => d === was).node().focus();
  }

  pins
    .on("click", (e, d) => { e.stopPropagation(); openPopup(d); })
    .on("keydown", (e, d) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openPopup(d, { focus: true }); }
    });

  svg.on("click", (e) => { if (!e.target.closest(".pin")) closePopup(); });

  /* ---------------- Reisebericht (Seitenpanel) ---------------- */
  const reader = $("#reader");
  const readerInner = $("#reader-inner");

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && active && !reader.open) closePopup({ returnFocus: true });
  });

  function renderReader(p) {
    readerPlace = p;
    const prev = places[(p.index - 1 + places.length) % places.length];
    const next = places[(p.index + 1) % places.length];
    readerInner.innerHTML = `
      <div class="reader-bar">
        <span class="mono">${String(p.index + 1).padStart(2, "0")} / ${String(places.length).padStart(2, "0")}</span>
        <span class="reader-bar-actions">
          <a class="reader-permalink mono" href="stories/${p.slug}/">${escapeHtml(tr("Open as page ↗"))}</a>
          <button type="button" class="icon-button" data-close aria-label="${escapeHtml(tr("Close story"))}">${icon("close")}</button>
        </span>
      </div>
      <article class="reader-article">
        <p class="eyebrow">${markerIcon(p.marker, "marker-icon eyebrow-marker")}${escapeHtml(p.name)}, ${escapeHtml(p.country)}</p>
        <h2 id="reader-title">${escapeHtml(p.title)}</h2>
        <div class="reader-facts mono"><span>${escapeHtml(p.date)}</span><span>${p.stops.length ? escapeHtml(tr(p.type === "roadtrip" ? "{n} stops" : "{n} ports", { n: p.stops.length })) : fmtCoord(p.lat, p.lng)}</span></div>
        ${p.image ? `<img class="reader-image" src="${escapeHtml(p.image)}" alt="${escapeHtml(p.imageAlt || p.name)}" width="1200" height="800">` : ""}
        <div class="reader-body">${p.paragraphs.map((t) => `<p>${escapeHtml(t)}</p>`).join("")}</div>
        ${stopsBlock(p)}
        ${tipsBlock(p)}
        ${instaBlock(p)}
        ${ctaBlock(p)}
      </article>
      ${places.length > 1 ? `
      <nav class="reader-nav" aria-label="More stories">
        <button type="button" data-go="${prev.index}"><span class="mono">${escapeHtml(tr("← Previous"))}</span><span>${escapeHtml(prev.name)}</span></button>
        <button type="button" data-go="${next.index}"><span class="mono">${escapeHtml(tr("Next →"))}</span><span>${escapeHtml(next.name)}</span></button>
      </nav>` : ""}`;

    wireInsta(p);
    readerInner.querySelector("[data-close]").addEventListener("click", () => reader.close());
    readerInner.querySelectorAll("[data-go]").forEach((b) =>
      b.addEventListener("click", () => {
        const target = places[Number(b.dataset.go)];
        renderReader(target);
        readerInner.scrollTop = 0;
        readerInner.querySelector("[data-close]").focus({ preventScroll: true });
        history.replaceState(null, "", `#${target.slug}`);
        document.title = `${target.title} – Aya Draganova`;
        markSelection();
        animate(svg).call(zoom.transform, targetFor(target));
      })
    );
  }

  /* ---------------- Häfen einer Kreuzfahrt im Bericht ---------------- */
  function stopsBlock(p) {
    if (!p.stops.length) return "";
    return `
      <section class="reader-section" aria-labelledby="ports-title">
        <p class="eyebrow" id="ports-title">${escapeHtml(tr(p.type === "roadtrip" ? "{n} stops" : "{n} ports of call", { n: p.stops.length }))}</p>
        <ol class="reader-ports">${p.stops.map((s, i) => `
          <li><a href="stories/${p.slug}/#${s.slug}"><span class="reader-port-n mono">${String(i + 1).padStart(2, "0")}</span><span><strong>${escapeHtml(s.name)}</strong><span class="mono">${escapeHtml(s.country)}${s.year ? ` · ${s.year}` : ""}</span></span></a></li>`).join("")}
        </ol>
        <a class="button reader-voyage" href="stories/${p.slug}/">${escapeHtml(tr(p.type === "roadtrip" ? "Open the whole road trip" : "Open the full voyage"))} ${icon("arrow")}</a>
      </section>`;
  }

  /* ---------------- Tipps und Top 3 Essen im Bericht ---------------- */
  // places.js: recommend: ["…", "…"], foods: [{ name: "…", note: "…" }, …] (oder nur Text)
  function tipsBlock(p) {
    const recs = (p.recommend || []).filter(Boolean);
    const foods = (p.foods || []).map((f) => (typeof f === "string" ? { name: f } : f)).filter((f) => f && f.name).slice(0, 3);
    return `
      ${recs.length ? `
      <section class="reader-section" aria-labelledby="recs-title">
        <p class="eyebrow" id="recs-title">${escapeHtml(tr("What I recommend"))}</p>
        <ul class="recs">${recs.map((r) => `<li>${escapeHtml(r)}</li>`).join("")}</ul>
      </section>` : ""}
      ${foods.length ? `
      <section class="reader-section" aria-labelledby="foods-title">
        <p class="eyebrow" id="foods-title">${escapeHtml(tr("My top {n} foods", { n: foods.length }))}</p>
        <ol class="foods">${foods.map((f, n) => `<li><span class="food-rank">${n + 1}</span><span><strong>${escapeHtml(f.name)}</strong>${f.note ? `<span>${escapeHtml(f.note)}</span>` : ""}</span></li>`).join("")}</ol>
      </section>` : ""}`;
  }

  /* ---------------- Karte am Ende jedes Berichts ---------------- */
  const insta = (profile.socials || []).find((s) => s.network === "instagram" && s.url);
  function ctaBlock(p) {
    const mail = `mailto:${profile.email}?subject=${encodeURIComponent(tr("Tip for {place}", { place: p.name }))}`;
    return `
      <aside class="story-cta" aria-label="Stay in touch">
        <p class="story-cta-title">${escapeHtml(tr("Liked this postcard?"))}</p>
        <p>${escapeHtml(tr("New trips show up on Instagram first."))} ${escapeHtml(tr("Been to {place} yourself? Send me your best tip.", { place: p.name }))}</p>
        <div class="story-cta-actions">
          ${insta ? `<a class="button" href="${escapeHtml(insta.url)}" target="_blank" rel="noopener">${icon("instagram")} ${escapeHtml(insta.handle ? tr("Follow {handle}", { handle: insta.handle }) : tr("On Instagram"))}</a>` : ""}
          <a class="button button-ghost" href="${escapeHtml(mail)}">${icon("mail")} ${escapeHtml(tr("Email me a tip"))}</a>
        </div>
      </aside>`;
  }

  /* ---------------- Instagram-Posts und Reels im Bericht ---------------- */
  // Nur öffentliche Links zu /p/, /reel/ oder /tv/ werden eingebettet. Das Instagram-Skript
  // lädt erst, wenn ein Bericht mit Posts geöffnet wird.
  const instaUrl = (u) => {
    const m = String(u).match(/^https?:\/\/(?:www\.)?instagram\.com\/(?:[\w.]+\/)?(p|reel|reels|tv)\/([\w-]+)/i);
    return m ? `https://www.instagram.com/${m[1].toLowerCase() === "reels" ? "reel" : m[1].toLowerCase()}/${m[2]}/` : null;
  };
  // Einträge in p.instagram: entweder ein Link (Text) oder { url, place, year }.
  // Gibt es mehrere Orte, erscheinen Filter-Chips, mit denen man auswählt, was man sehen will.
  const instaItems = (p) =>
    [...(p.instagram || []), ...p.stops.flatMap((s) => (s.instagram || []).map((u) => ({ url: u, place: s.name, year: s.year })))]
      .map((i) => (typeof i === "string" ? { url: i } : i))
      .map((i) => ({ ...i, url: instaUrl(i.url) }))
      .filter((i) => i.url);
  // Eingebettet als iframe (ohne Instagram-Skript). Die Leiste unten mit Likes und Kommentaren
  // wird abgeschnitten; bis der Post da ist, läuft ein Lade-Indikator.
  const instaPosts = (items) =>
    items.map((i) => `
      <figure class="insta-post">
        ${i.place ? `<figcaption class="mono">${escapeHtml(i.place)}${i.year ? ` · ${escapeHtml(String(i.year))}` : ""}</figcaption>` : ""}
        <div class="insta-frame is-loading">
          <div class="insta-loader" role="status"><span class="insta-spinner" aria-hidden="true"></span><span class="mono">${escapeHtml(tr("Loading post"))}</span></div>
          <iframe src="${escapeHtml(i.url)}embed/" title="${escapeHtml(i.place ? tr("Instagram post from {place}", { place: i.place }) : tr("Instagram post"))}" loading="lazy" scrolling="no" allowtransparency="true"></iframe>
        </div>
        <a class="insta-open mono" href="${escapeHtml(i.url)}" target="_blank" rel="noopener">${escapeHtml(tr("Open on Instagram ↗"))}</a>
      </figure>`).join("");
  // Datenschutz: Posts laden erst nach einem Klick (dann gilt das für den Rest des Besuchs).
  let instaOK = false;
  try { instaOK = sessionStorage.getItem("insta-ok") === "1"; } catch (e) { /* ignorieren */ }
  function instaBlock(p) {
    const items = instaItems(p);
    if (!items.length) return "";
    if (!instaOK) return `
      <section class="reader-insta" aria-label="${escapeHtml(tr("On Instagram"))}">
        <p class="eyebrow">${escapeHtml(tr("On Instagram"))}</p>
        <div class="insta-consent">
          <p>${escapeHtml(items.length === 1 ? tr("There is an Instagram post for this story.") : tr("There are {n} Instagram posts for this story.", { n: items.length }))} ${escapeHtml(tr("They load from Instagram, which shares your IP address with Meta."))} <a href="privacy.html">${escapeHtml(tr("Privacy"))}</a></p>
          <div class="insta-consent-actions">
            <button type="button" class="button" data-insta-load>${escapeHtml(items.length === 1 ? tr("Show post") : tr("Show {n} posts", { n: items.length }))}</button>
            <a class="insta-open mono" href="${escapeHtml(items[0].url)}" target="_blank" rel="noopener">${escapeHtml(tr("Open on Instagram ↗"))}</a>
          </div>
        </div>
      </section>`;
    const places = [...new Set(items.map((i) => i.place).filter(Boolean))];
    const filter = places.length > 1 ? `
        <div class="insta-filter" role="group" aria-label="${escapeHtml(tr("Choose a place"))}">
          <button type="button" class="insta-chip is-on" data-insta-place="" aria-pressed="true">${escapeHtml(tr("All"))} <span>${items.length}</span></button>
          ${places.map((pl) => `<button type="button" class="insta-chip" data-insta-place="${escapeHtml(pl)}" aria-pressed="false">${escapeHtml(pl)} <span>${items.filter((i) => i.place === pl).length}</span></button>`).join("")}
        </div>` : "";
    return `
      <section class="reader-insta" aria-label="${escapeHtml(tr("On Instagram"))}">
        <p class="eyebrow">${escapeHtml(tr("On Instagram"))}</p>
        ${filter}
        <div class="insta-list">${instaPosts(items)}</div>
      </section>`;
  }
  function wireInsta(p) {
    const btn = readerInner.querySelector("[data-insta-load]");
    if (btn) {
      btn.addEventListener("click", () => {
        instaOK = true;
        try { sessionStorage.setItem("insta-ok", "1"); } catch (e) { /* ignorieren */ }
        const section = btn.closest(".reader-insta");
        section.insertAdjacentHTML("afterend", instaBlock(p));
        section.remove();
        wireInsta(p);
        const first = readerInner.querySelector(".insta-chip, .insta-open");
        if (first) first.focus({ preventScroll: true });
      });
      return;
    }
    loadInstagram();
    wireInstaFilter(p);
  }
  function wireInstaFilter(p) {
    const box = readerInner.querySelector(".insta-filter");
    if (!box) return;
    const items = instaItems(p);
    const list = readerInner.querySelector(".insta-list");
    box.querySelectorAll(".insta-chip").forEach((chip) =>
      chip.addEventListener("click", () => {
        const sel = chip.dataset.instaPlace;
        box.querySelectorAll(".insta-chip").forEach((c) => {
          const on = c === chip;
          c.classList.toggle("is-on", on);
          c.setAttribute("aria-pressed", on);
        });
        list.innerHTML = instaPosts(sel ? items.filter((i) => i.place === sel) : items);
        loadInstagram();
      })
    );
  }
  // Instagram meldet die Höhe jedes eingebetteten Posts per postMessage ("MEASURE").
  // Davon ziehen wir die Fußleiste (Mehr ansehen, Likes, Kommentieren) ab.
  const INSTA_FOOTER = 155;
  window.addEventListener("message", (e) => {
    if (e.origin !== "https://www.instagram.com") return;
    let d;
    try { d = typeof e.data === "string" ? JSON.parse(e.data) : e.data; } catch (err) { return; }
    if (!d || d.type !== "MEASURE" || !d.details || !d.details.height) return;
    const frame = [...readerInner.querySelectorAll(".insta-frame iframe")].find((f) => f.contentWindow === e.source);
    if (!frame) return;
    const h = d.details.height;
    frame.style.height = `${h}px`;
    frame.parentElement.style.height = `${Math.max(160, h - INSTA_FOOTER)}px`;
    frame.parentElement.classList.remove("is-loading", "is-slow");
  });
  function loadInstagram() {
    readerInner.querySelectorAll(".insta-frame.is-loading iframe").forEach((f) =>
      f.addEventListener("load", () => {
        // Kommt keine Höhe (z.B. blockiert), Post trotzdem zeigen statt ewig zu laden
        setTimeout(() => { if (f.parentElement.classList.contains("is-loading")) f.parentElement.classList.replace("is-loading", "is-slow"); }, 5000);
      }, { once: true })
    );
  }

  function openReader(p) {
    closePopup();
    renderReader(p);
    markSelection();
    if (!reader.open) reader.showModal();
    readerInner.scrollTop = 0;
    readerInner.querySelector("[data-close]").focus({ preventScroll: true });
    history.replaceState(null, "", `#${p.slug}`);
    document.title = `${p.title} – Aya Draganova`;
  }

  const baseTitle = document.title;
  reader.addEventListener("close", () => {
    readerPlace = null;
    markSelection();
    document.title = baseTitle;
    history.replaceState(null, "", location.pathname + location.search);
  });
  // Klick auf den abgedunkelten Hintergrund schließt
  reader.addEventListener("click", (e) => { if (e.target === reader) reader.close(); });

  /* ---------------- Journal ---------------- */
  // Startseite: angeheftete Orte (pinned) + die neuesten 5. Alle anderen stehen auf journal.html.
  const LATEST = 5;
  // Highlights (Feld "highlight": 1, 2, 3 …) in dieser Reihenfolge ganz oben
  const highlights = places.filter((p) => p.highlight).sort((a, b) => Number(a.highlight) - Number(b.highlight));
  const pinned = places.filter((p) => p.pinned && !p.highlight);
  const featured = [...pinned, ...places.filter((p) => !p.pinned && !p.highlight).slice(0, LATEST)];
  const PIN_LABEL = { home: tr("My home"), heart: tr("My home country"), ship: tr("Highlight"), car: tr("Road trip"), bus: tr("Road trip") };
  // Highlight-Karte: Mini-Ozean mit Schiff (Wellen laufen nahtlos über 2880 Einheiten)
  const wave = (period, amp, base, h) => {
    let d = `M0 ${base}`;
    for (let x = 0; x < 2880; x += period) d += ` Q${x + period / 4} ${base - amp} ${x + period / 2} ${base} T${x + period} ${base}`;
    return `${d} V${h} H0Z`;
  };
  // Kiefernwald als Zickzack-Silhouette (nahtlos über 2880 Einheiten)
  const pines = () => {
    const H = [26, 38, 30, 44, 24, 36, 48, 28, 40, 32, 46, 30];
    let d = "M0 100V70", x = 0;
    for (let k = 0; x < 2880; k++) { const h = H[k % H.length], w = 10 + (h % 7); d += `L${x + w} ${70 - h}L${x + 2 * w} 70`; x += 2 * w; }
    return `${d}V100Z`;
  };
  const highlightCard = (p) => {
    const countries = new Set(p.stops.map((s) => s.country)).size;
    const meta = [p.stops.length ? tr(p.type === "roadtrip" ? "{n} stops" : "{n} ports", { n: p.stops.length }) : "", countries ? tr("{n} countries", { n: countries }) : "", p.date].filter(Boolean).join(" · ");
    const road = p.type === "roadtrip";
    const vehicle = (window.VEHICLES || {})[p.vehicle || "car"];
    const scene = road ? `
        <span class="highlight-sea is-road" aria-hidden="true">
          <span class="highlight-sun"></span>
          <svg class="hl-wave hills" viewBox="0 0 2880 100" preserveAspectRatio="none"><path d="${p.scene === "nordic" ? pines() : wave(720, 16, 34, 100)}"/></svg>
          <span class="hl-road"><span class="hl-road-line"></span></span>
          ${vehicle ? `<svg class="hl-vehicle is-${p.vehicle || "car"}" viewBox="0 0 640 210">${vehicle.svg}</svg>` : ""}
        </span>` : "";
    return `
      <li class="highlight-item" data-reveal><a class="highlight${road ? " is-road" : ""}${p.scene ? ` is-${p.scene}` : ""}" href="stories/${p.slug}/">${scene || `
        <span class="highlight-sea" aria-hidden="true">
          <span class="highlight-sun"></span>
          <svg class="hl-wave w1" viewBox="0 0 2880 100" preserveAspectRatio="none"><path d="${wave(480, 8, 30, 100)}"/></svg>
          <svg class="hl-ship" viewBox="0 0 640 200"><path class="hs-funnel" d="M236 64 244 30h40l-4 34z"/><rect class="hs-deck" x="150" y="60" width="290" height="22" rx="6"/><rect class="hs-deck" x="110" y="80" width="392" height="24" rx="6"/><rect class="hs-deck" x="80" y="102" width="462" height="26" rx="6"/><path class="hs-win" d="M170 71h255M126 92h362M98 115h428"/><path class="hs-hull" d="M28 126h586l-42 60q-4 6-12 6H86q-12 0-20-10z"/><path class="hs-stripe" d="M35 137h571l-6 8H41z"/><path class="hs-keel" d="M52 170h536l-16 16q-4 6-12 6H86q-12 0-20-10z"/></svg>
          <svg class="hl-wave w2" viewBox="0 0 2880 100" preserveAspectRatio="none"><path d="${wave(360, 10, 46, 100)}"/></svg>
          <svg class="hl-wave w3" viewBox="0 0 2880 100" preserveAspectRatio="none"><path d="${wave(288, 8, 64, 100)}"/></svg>
        </span>`}
        <span class="highlight-text">
          <span class="highlight-badge mono">${markerIcon(p.marker)} ${escapeHtml(tr(road ? "Road trip" : p.type === "cruise" ? "Cruise" : "Highlight"))}</span>
          <span class="highlight-title">${escapeHtml(p.title)}</span>
          <span class="highlight-meta mono">${escapeHtml(meta)}</span>
          <span class="button highlight-cta">${escapeHtml(tr(p.type === "cruise" ? "Set sail" : p.type === "roadtrip" ? "Hit the road" : "Read the story"))} ${icon("arrow")}</span>
        </span>
      </a></li>`;
  };
  $("#entries").innerHTML = highlights.map(highlightCard).join("") + featured
    .map((p) => `
      <li><a class="entry" href="stories/${p.slug}/" data-place="${p.index}">
        <span class="entry-thumb" aria-hidden="true">${p.thumb
          ? `<img src="${escapeHtml(p.thumb)}" alt="" width="150" height="150" loading="lazy" decoding="async">`
          : `<span>${escapeHtml((p.country || p.name).charAt(0))}</span>`}</span>
        <span class="entry-title">${p.pinned && MARKERS[p.marker] ? `<span class="entry-pin" role="img" aria-label="${PIN_LABEL[p.marker] || ""}">${markerIcon(p.marker)}</span>` : ""}${escapeHtml(p.title)}</span>
        <span class="entry-place">${escapeHtml(p.name)}, ${escapeHtml(p.country)}</span>
        <span class="entry-date mono">${escapeHtml(p.date)}</span>
        <span class="entry-arrow" aria-hidden="true">${icon("arrow")}</span>
      </a></li>`)
    .join("");
  const allBtn = $("#all-stories");
  if (places.length > featured.length + highlights.length) allBtn.innerHTML = `${escapeHtml(tr("All {n} stories", { n: places.length }))} ${icon("arrow")}`;
  else allBtn.hidden = true;

  // Echte Links (für Suchmaschinen und "In neuem Tab öffnen"); ein normaler Klick öffnet den Bericht hier
  document.querySelectorAll("[data-place]").forEach((el) =>
    el.addEventListener("click", (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button > 0) return;
      e.preventDefault();
      const p = places[Number(el.dataset.place)];
      svg.call(zoom.transform, targetFor(p));
      openReader(p);
    })
  );

  /* ---------------- Start: Link mit #ort öffnet den Bericht ---------------- */
  svg.call(zoom.transform, home());
  // #ort, auch alte Links auf einzelne Häfen (#jamaica öffnet die Kreuzfahrt)
  const placeForHash = (h) => places.find((p) => `#${p.slug}` === h) || places.find((p) => p.stops.some((s) => `#${s.slug}` === h));
  const fromHash = placeForHash(location.hash);
  if (fromHash) {
    svg.call(zoom.transform, targetFor(fromHash));
    openReader(fromHash);
  }
  // Auch ein #ort-Link auf derselben Seite öffnet den Bericht
  window.addEventListener("hashchange", () => {
    const p = placeForHash(location.hash);
    if (p && p !== readerPlace) { svg.call(zoom.transform, targetFor(p)); openReader(p); }
  });

  /* ---------------- Hell / Dunkel ---------------- */
  const themeBtn = $(".theme-toggle");
  const root = document.documentElement;
  const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");
  const getTheme = () => root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  function applyTheme(t) {
    root.setAttribute("data-theme", t);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", t === "dark" ? "#0e0a0c" : "#fbf8f9");
    themeBtn.innerHTML = icon(t === "dark" ? "sun" : "moon");
    themeBtn.setAttribute("aria-label", tr(t === "dark" ? "Switch to light mode" : "Switch to dark mode"));
  }
  applyTheme(getTheme());
  themeBtn.addEventListener("click", () => {
    const t = getTheme() === "dark" ? "light" : "dark";
    applyTheme(t);
    try { localStorage.setItem("theme", t); } catch (e) { /* ignorieren */ }
  });
  // Ohne eigene Wahl folgt die Seite dem System
  darkQuery.addEventListener("change", (e) => {
    let saved = null;
    try { saved = localStorage.getItem("theme"); } catch (err) { /* ignorieren */ }
    if (saved !== "light" && saved !== "dark") applyTheme(e.matches ? "dark" : "light");
  });

  /* ---------------- Header & Menü ---------------- */
  const header = $(".site-header");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const toggle = $(".menu-toggle");
  const nav = $("#site-nav");
  const setMenu = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("is-open", open);
  };
  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("is-open")) { setMenu(false); toggle.focus(); }
  });

  /* ---------------- Kontakt: "Let's talk about …" mit wechselnden Wörtern ---------------- */
  // Die Wörter stehen in index.html im Attribut data-rotate
  const rotator = $("[data-rotate]");
  if (rotator && !reduceMotion.matches) {
    let words = [];
    try { words = JSON.parse(rotator.dataset.rotate); } catch (e) { /* ignorieren */ }
    let n = 0;
    const next = () => {
      if (document.hidden || words.length < 2) return;
      rotator.classList.add("is-out");
      setTimeout(() => {
        n = (n + 1) % words.length;
        rotator.textContent = words[n];
        rotator.classList.remove("is-out");
        rotator.classList.add("is-in");
        requestAnimationFrame(() => requestAnimationFrame(() => rotator.classList.remove("is-in")));
      }, 380);
    };
    setInterval(next, 2600);
  }

  /* ---------------- Reisepass im Hero ---------------- */
  // Zu Beginn zu. Mit Maus: aufklappen beim Drüberfahren, zuklappen beim Verlassen.
  // Touch und Tastatur: Klick auf den Umschlag öffnet, "Close" schließt.
  const passport = $("#passport");
  if (passport) {
    const front = passport.querySelector(".passport-front");
    const hoverQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const setOpen = (open) => {
      passport.classList.toggle("is-open", open);
      front.setAttribute("aria-expanded", String(open));
    };
    // Nach "Close" oder Escape bleibt die Maus oft im Pass stehen. Ohne Sperre würde die
    // nächste Mausbewegung ihn sofort wieder öffnen. Die Sperre endet, wenn die Maus den Pass verlässt.
    let hoverLocked = false;
    const closeByHand = () => { setOpen(false); hoverLocked = true; front.focus(); };
    front.addEventListener("click", () => setOpen(!passport.classList.contains("is-open")));
    passport.querySelector("[data-passport='close']").addEventListener("click", closeByHand);
    // Hover wird nur über feste Zonen aus dem Layout bestimmt, nie über die bewegten Teile
    // (mouseenter/mouseleave). Der Umschlag dreht und das Buch verschiebt sich beim Auf- und
    // Zuklappen. Was unter der Maus liegt, wechselte dabei hin und her, und der Pass klappte
    // knapp neben dem Rand in einer Schleife auf und zu (Flackern).
    // offsetLeft/-Width ignorieren transforms, die Zonen bewegen sich also nicht mit.
    // Öffnen: nur über dem geschlossenen Umschlag. Schließen: erst außerhalb des offenen Buchs
    // (plus etwas Rand). Die Öffnen-Zone liegt ganz in der Schließen-Zone, so kann nichts pendeln.
    const book = passport.querySelector(".passport-book");
    const stacked = window.matchMedia("(max-width: 720px)"); // gleiche Grenze wie in style.css
    const SLACK = 12;
    const zones = () => {
      const r = passport.getBoundingClientRect();
      const bx = r.left + book.offsetLeft, by = r.top + book.offsetTop, bw = book.offsetWidth, bh = book.offsetHeight;
      // Geschlossen liegt der Umschlag am Desktop in der mittleren Hälfte des Buchs,
      // in der schmalen Ansicht füllt er die Breite und die obere Hälfte des offenen Buchs.
      const isOpen = passport.classList.contains("is-open");
      const cover = stacked.matches
        ? { l: bx, r: bx + bw, t: by, b: by + (isOpen ? bh / 2 : bh) }
        : { l: bx + bw / 4, r: bx + bw * 3 / 4, t: by, b: by + bh };
      const all = { l: Math.min(r.left, bx) - SLACK, r: Math.max(r.right, bx + bw) + SLACK, t: r.top - SLACK, b: r.bottom + SLACK };
      return { cover, all };
    };
    const within = (z, x, y) => x >= z.l && x <= z.r && y >= z.t && y <= z.b;
    let pending = null;
    const update = () => {
      const { x, y } = pending; pending = null;
      const { cover, all } = zones();
      const isOpen = passport.classList.contains("is-open");
      if (!within(all, x, y)) {
        hoverLocked = false;
        if (isOpen && !passport.querySelector(":focus-visible")) setOpen(false);
      } else if (!isOpen && !hoverLocked && within(cover, x, y)) {
        setOpen(true);
      }
    };
    document.addEventListener("mousemove", (e) => {
      if (!hoverQuery.matches) return;
      if (!pending) requestAnimationFrame(update);
      pending = { x: e.clientX, y: e.clientY };
    }, { passive: true });
    // Maus verlässt das Fenster: zuklappen
    document.documentElement.addEventListener("mouseleave", () => {
      hoverLocked = false;
      if (hoverQuery.matches && !passport.querySelector(":focus-visible")) setOpen(false);
    });
    passport.addEventListener("keydown", (e) => { if (e.key === "Escape" && passport.classList.contains("is-open")) closeByHand(); });
  }

  /* ---------------- Scroll-Einblendung ---------------- */
  const revealEls = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window && !reduceMotion.matches) {
    const io = new IntersectionObserver(
      (items) => items.forEach((it) => {
        if (it.isIntersecting) { it.target.classList.add("is-visible"); io.unobserve(it.target); }
      }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }
})();
