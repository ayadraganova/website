(() => {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const $ = (sel) => document.querySelector(sel);

  const escapeHtml = (s = "") =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const slugify = (s) =>
    s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

  /* ---------------- Daten ---------------- */
  const world = topojson.feature(WORLD_TOPO, WORLD_TOPO.objects.countries);
  world.features = world.features.filter((f) => f.id !== "010"); // ohne Antarktis

  // Land zu jedem Ort automatisch finden (auch knapp an der Küste)
  const findCountry = (lng, lat) => {
    const offsets = [[0, 0], [.5, 0], [-.5, 0], [0, .5], [0, -.5], [1, 0], [-1, 0], [0, 1], [0, -1], [1.5, 1.5], [-1.5, -1.5], [1.5, -1.5], [-1.5, 1.5]];
    for (const [dx, dy] of offsets) {
      const hit = world.features.find((f) => d3.geoContains(f, [lng + dx, lat + dy]));
      if (hit) return hit;
    }
    return null;
  };

  places.forEach((p, i) => {
    p.index = i;
    p.slug = slugify(p.name);
    p.feature = findCountry(p.lng, p.lat);
  });

  const visitedIds = new Set(places.map((p) => p.feature && p.feature.id).filter(Boolean));

  $("#stat-places").textContent = places.length;
  $("#stat-countries").textContent = new Set(places.map((p) => p.country)).size;
  $("#year").textContent = new Date().getFullYear();

  /* ---------------- Social Links ---------------- */
  const socials = $("#socials");
  profile.socials
    .filter((s) => s.url)
    .forEach((s) => {
      const li = document.createElement("li");
      li.innerHTML = `<a href="${escapeHtml(s.url)}" target="_blank" rel="noopener">${escapeHtml(s.label)} <span aria-hidden="true">↗</span></a>`;
      socials.appendChild(li);
    });

  let current = null;

  /* ---------------- Karte ---------------- */
  // Die Karte füllt immer genau ihre Fläche aus und wird bei Größenänderung neu berechnet
  const mapEl = $("#map");
  let W = 960, H = 520;
  const projection = d3.geoEqualEarth();
  const path = d3.geoPath(projection);

  const svg = d3.select(mapEl).append("svg");

  const layer = svg.append("g");

  const countries = layer.append("g")
    .selectAll("path")
    .data(world.features)
    .join("path")
    .attr("class", (d) => "country" + (visitedIds.has(d.id) ? " is-visited" : ""));

  const pins = layer.append("g")
    .selectAll("g")
    .data(places)
    .join("g")
    .attr("class", "pin")
    .attr("tabindex", 0)
    .attr("role", "button")
    .attr("aria-label", (d) => `${d.name}, ${d.country}: ${d.title}`);

  pins.append("circle").attr("class", "pin-hit").attr("r", 22);
  pins.append("circle").attr("class", "pin-halo").attr("r", 7);
  pins.append("circle").attr("class", "pin-dot").attr("r", 6);
  pins.append("text").attr("class", "pin-label").attr("y", -16).text((d) => d.name);

  let k = 1;
  const placePins = () =>
    pins.attr("transform", (d) => {
      const [x, y] = projection([d.lng, d.lat]);
      return `translate(${x},${y}) scale(${1 / k})`;
    });

  const zoom = d3.zoom()
    .scaleExtent([1, 8])
    // Mausrad nur mit Strg/⌘, Touch nur mit zwei Fingern – so bleibt die Seite scrollbar
    .filter((e) => {
      if (e.type === "wheel") return e.ctrlKey || e.metaKey;
      if (e.type === "touchstart") return e.touches.length > 1;
      return !e.button;
    })
    .on("zoom", (e) => {
      k = e.transform.k;
      layer.attr("transform", e.transform);
      placePins();
    });

  svg.call(zoom).on("dblclick.zoom", null);

  const layout = () => {
    W = Math.max(280, mapEl.clientWidth);
    H = Math.max(200, mapEl.clientHeight);
    const pad = Math.min(W, H) * 0.06;
    projection.fitExtent([[pad, pad], [W - pad, H - pad]], world);
    svg.attr("viewBox", `0 0 ${W} ${H}`).attr("width", W).attr("height", H);
    countries.attr("d", path);
    zoom.extent([[0, 0], [W, H]]).translateExtent([[0, 0], [W, H]]);
    placePins();
  };
  layout();

  let lastSize = `${W}x${H}`;
  new ResizeObserver(() => {
    const size = `${mapEl.clientWidth}x${mapEl.clientHeight}`;
    if (size === lastSize) return;
    lastSize = size;
    layout();
    if (current) flyTo(current, true);
    else svg.call(zoom.transform, d3.zoomIdentity);
  }).observe(mapEl);

  const animate = (sel) => (reduceMotion.matches ? sel : sel.transition().duration(800).ease(d3.easeCubicInOut));

  document.querySelectorAll("[data-zoom]").forEach((btn) =>
    btn.addEventListener("click", () => {
      const action = btn.dataset.zoom;
      if (action === "in") animate(svg).call(zoom.scaleBy, 1.6);
      if (action === "out") animate(svg).call(zoom.scaleBy, 1 / 1.6);
      if (action === "reset") animate(svg).call(zoom.transform, d3.zoomIdentity);
    })
  );

  const flyTo = (p, instant = false) => {
    const [x, y] = projection([p.lng, p.lat]);
    const scale = Math.max(k, 3);
    const t = d3.zoomIdentity.translate(W / 2, H / 2).scale(scale).translate(-x, -y);
    (instant ? svg : animate(svg)).call(zoom.transform, t);
  };

  /* ---------------- Panel ---------------- */
  const panel = $("#panel");

  const renderIntro = () => {
    panel.innerHTML = `
      <div class="panel-intro">
        <p class="eyebrow">Reisebericht</p>
        <h3>Wähle einen Ort.</h3>
        <p>Klick auf einen Pin, einen Stempel oder einen Eintrag im Journal. Der Bericht erscheint dann hier.</p>
        ${places.length ? `<button type="button" class="button button-small" data-start>Mit ${escapeHtml(places[0].name)} beginnen</button>` : ""}
      </div>`;
    const start = panel.querySelector("[data-start]");
    if (start) start.addEventListener("click", () => select(places[0]));
  };

  const renderPlace = (p) => {
    const prev = places[(p.index - 1 + places.length) % places.length];
    const next = places[(p.index + 1) % places.length];
    const paragraphs = (p.text || "").split(/\n\n+/).map((t) => `<p>${escapeHtml(t)}</p>`).join("");
    const image = p.image
      ? `<img class="panel-image" src="${escapeHtml(p.image)}" alt="${escapeHtml(p.imageAlt || p.name)}" loading="lazy" width="800" height="600">`
      : "";

    panel.innerHTML = `
      <div class="panel-top">
        <button type="button" class="ghost-button" data-back><span aria-hidden="true">←</span> Alle Orte</button>
        <span class="panel-counter">${p.index + 1} / ${places.length}</span>
      </div>
      <p class="eyebrow">${escapeHtml(p.name)}, ${escapeHtml(p.country)} · ${escapeHtml(p.date)}</p>
      <h3>${escapeHtml(p.title)}</h3>
      ${image}
      <div class="panel-body">${paragraphs}</div>
      ${places.length > 1 ? `
      <nav class="panel-nav" aria-label="Weitere Orte">
        <button type="button" data-go="${prev.index}"><small>Zurück</small><span>${escapeHtml(prev.name)}</span></button>
        <button type="button" data-go="${next.index}"><small>Weiter</small><span>${escapeHtml(next.name)}</span></button>
      </nav>` : ""}`;

    panel.querySelector("[data-back]").addEventListener("click", clear);
    panel.querySelectorAll("[data-go]").forEach((b) =>
      b.addEventListener("click", () => select(places[Number(b.dataset.go)]))
    );
    panel.scrollTop = 0;
  };

  const markSelection = () => {
    pins.classed("is-selected", (d) => d === current).attr("aria-pressed", (d) => String(d === current));
    if (current) pins.filter((d) => d === current).raise();
    countries.classed("is-active", (d) => current && current.feature && d.id === current.feature.id);
    document.querySelectorAll("[data-place]").forEach((el) => {
      const on = current && Number(el.dataset.place) === current.index;
      el.classList.toggle("is-selected", on);
      el.setAttribute("aria-pressed", String(on));
    });
  };

  function select(p, { scroll = false } = {}) {
    current = p;
    renderPlace(p);
    markSelection();
    flyTo(p);
    history.replaceState(null, "", `#${p.slug}`);
    if (scroll) {
      $("#karte").scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth", block: "start" });
      panel.focus({ preventScroll: true });
    }
  }

  function clear() {
    current = null;
    renderIntro();
    markSelection();
    animate(svg).call(zoom.transform, d3.zoomIdentity);
    history.replaceState(null, "", location.pathname + location.search);
  }

  pins
    .on("click", (e, d) => select(d))
    .on("keydown", (e, d) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        select(d);
      }
    });

  /* ---------------- Stempel ---------------- */
  const rotations = [-7, 5, -3, 8, -5, 3];
  const stamps = $("#stamps");
  places.slice(0, 6).forEach((p, i) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <button type="button" class="stamp${i % 3 === 1 ? " is-rect" : ""}" style="--r:${rotations[i % rotations.length]}deg" data-place="${p.index}" aria-pressed="false">
        <span class="stamp-country">${escapeHtml(p.country)}</span>
        <span class="stamp-name">${escapeHtml(p.name)}</span>
        <span class="stamp-date">${escapeHtml(p.date)}</span>
      </button>`;
    stamps.appendChild(li);
  });

  /* ---------------- Journal ---------------- */
  const entries = $("#entries");
  places.forEach((p) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <button type="button" class="entry" data-place="${p.index}" aria-pressed="false">
        <span class="entry-date">${escapeHtml(p.date)}</span>
        <span class="entry-main">
          <span class="entry-place">${escapeHtml(p.name)}, ${escapeHtml(p.country)}</span>
          <span class="entry-title">${escapeHtml(p.title)}</span>
        </span>
        <span class="entry-arrow" aria-hidden="true">→</span>
      </button>`;
    entries.appendChild(li);
  });

  document.querySelectorAll("[data-place]").forEach((el) =>
    el.addEventListener("click", () => select(places[Number(el.dataset.place)], { scroll: true }))
  );

  /* ---------------- Start ---------------- */
  const fromHash = places.find((p) => `#${p.slug}` === location.hash);
  if (fromHash) {
    current = fromHash;
    renderPlace(fromHash);
    markSelection();
    // nach dem ersten Layout zoomen
    requestAnimationFrame(() => flyTo(fromHash));
  } else {
    renderIntro();
  }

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
    if (e.key === "Escape" && nav.classList.contains("is-open")) {
      setMenu(false);
      toggle.focus();
    }
  });

  /* ---------------- Scroll-Einblendung ---------------- */
  const revealEls = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window && !reduceMotion.matches) {
    const io = new IntersectionObserver(
      (items) =>
        items.forEach((it) => {
          if (it.isIntersecting) {
            it.target.classList.add("is-visible");
            io.unobserve(it.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }
})();
