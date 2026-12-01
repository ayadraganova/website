// Kreuzfahrt-Story: Hafen-Karten blenden beim Scrollen ein, das Schiff auf der Routenkarte
// fährt mit dem Scrollen von Hafen zu Hafen, unten zeigt ein kleines Schiff den Fortschritt.
(() => {
  "use strict";
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* Fotos der Hafen-Karten: erst zeigen, wenn sie geladen sind (weiches Einblenden in cruise.css) */
  $$(".port-photo").forEach((img) => {
    const show = () => img.classList.add("is-loaded");
    if (img.complete && img.naturalWidth) show();
    else { img.addEventListener("load", show, { once: true }); img.addEventListener("error", show, { once: true }); }
  });

  /* Einblenden */
  const reveal = $$(".port, [data-reveal]");
  if ("IntersectionObserver" in window && !reduce.matches) {
    const io = new IntersectionObserver((items) => items.forEach((it) => {
      if (it.isIntersecting) { it.target.classList.add("is-in", "is-visible"); io.unobserve(it.target); }
    }), { rootMargin: "0px 0px -10% 0px", threshold: 0.05 });
    reveal.forEach((el) => io.observe(el));
  } else {
    reveal.forEach((el) => el.classList.add("is-in", "is-visible"));
  }

  /* Routenkarte */
  const ports = $$(".port");
  const legs = $$(".route-leg");
  const dots = $$(".route-port");
  const ship = document.querySelector(".route-ship");
  const rot = document.querySelector(".route-ship-rot");
  const progress = document.querySelector(".voyage-progress");
  const hero = document.querySelector(".voyage-hero");
  const end = document.querySelector(".voyage-end");
  if (!ports.length || !ship) return;
  // Rundreise: der Satz am Ende ist die letzte Station (zurück zum Start)
  const finalEl = document.querySelector("[data-final]");
  const marks = finalEl ? [...ports, finalEl] : ports;

  const lens = legs.map((l) => l.getTotalLength());
  legs.forEach((l, i) => { l.style.strokeDasharray = `${lens[i]} ${lens[i]}`; l.style.strokeDashoffset = lens[i]; });

  // Ziel: Position 0 … ports.length-1 (Bruchteile = unterwegs zwischen zwei Häfen)
  function target() {
    const mid = window.innerHeight * 0.5;
    const c = marks.map((p) => { const r = p.getBoundingClientRect(); return r.top + Math.min(r.height, window.innerHeight) * 0.35; });
    if (mid <= c[0]) return 0;
    for (let i = 0; i < c.length - 1; i++) {
      if (mid < c[i + 1]) return i + (mid - c[i]) / (c[i + 1] - c[i]);
    }
    return c.length - 1;
  }

  let t = 0, goal = 0, raf = 0, lastActive = -1;
  function draw() {
    const n = legs.length;
    const leg = Math.min(Math.floor(t), n - 1);
    const frac = Math.max(0, Math.min(1, t - leg));
    legs.forEach((l, i) => { l.style.strokeDashoffset = i < leg ? 0 : i > leg ? lens[i] : lens[i] * (1 - frac); });
    if (n) {
      const L = legs[leg], len = lens[leg];
      const at = L.getPointAtLength(len * frac);
      const ahead = L.getPointAtLength(Math.min(len, len * frac + 1));
      const behind = L.getPointAtLength(Math.max(0, len * frac - 1));
      const ang = Math.atan2(ahead.y - behind.y, ahead.x - behind.x) * 180 / Math.PI;
      // Fähre oder Straße: an einem Hafen gilt das Verkehrsmittel der Etappe davor
      const mode = frac > 0 ? L.dataset.mode : leg > 0 ? legs[leg - 1].dataset.mode : "road";
      ship.classList.toggle("on-ferry", mode === "ferry");
      if (progress) progress.classList.toggle("on-ferry", mode === "ferry");
      ship.setAttribute("transform", `translate(${at.x.toFixed(1)} ${at.y.toFixed(1)})`);
      rot.setAttribute("transform", `rotate(${ang.toFixed(1)})`);
    }
    const r = Math.round(t), active = r % ports.length; // r = ports.length: zurück am Start
    if (r !== lastActive) {
      lastActive = r;
      dots.forEach((d, i) => { d.classList.toggle("is-active", i === active); d.classList.toggle("is-done", i < r); });
      ports.forEach((p, i) => p.classList.toggle("is-active", i === active));
    }
  }
  function tick() {
    const d = goal - t;
    t = Math.abs(d) < 0.002 || reduce.matches ? goal : t + d * 0.12;
    draw();
    raf = t === goal ? 0 : requestAnimationFrame(tick);
  }
  function onScroll() {
    goal = target();
    if (!raf) raf = requestAnimationFrame(tick);
    if (progress) {
      const h = hero.getBoundingClientRect(), e = end.getBoundingClientRect();
      progress.classList.toggle("is-on", h.bottom < window.innerHeight * 0.4 && e.top > window.innerHeight * (finalEl ? -0.2 : 0.3));
      progress.style.setProperty("--p", (goal / Math.max(1, marks.length - 1)).toFixed(4));
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  t = goal = target();
  draw();
  onScroll();

  // Klick auf einen Hafen in der Karte springt zur Karte des Hafens
  dots.forEach((d, i) => {
    d.style.cursor = "pointer";
    d.addEventListener("click", () => ports[i].scrollIntoView({ behavior: reduce.matches ? "auto" : "smooth", block: "start" }));
  });
})();
