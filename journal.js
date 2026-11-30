// Seite "All stories": eine Kachel pro Bericht. Ein Klick öffnet den Bericht auf der Karte (index.html#ort).
(() => {
  "use strict";
  const $ = (s) => document.querySelector(s);
  const escapeHtml = (s = "") =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const slugify = (s) =>
    s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  const MARKERS = {
    heart: '<path d="M12 20.5s-7.6-4.6-9.6-9.3C.9 7.7 3.1 4 6.8 4c2.2 0 3.7 1.2 5.2 3 1.5-1.8 3-3 5.2-3 3.7 0 5.9 3.7 4.4 7.2-2 4.7-9.6 9.3-9.6 9.3z"/>',
    home: '<path d="M2.8 11.2 12 3.6l9.2 7.6c.4.3.1.9-.4.9H19.5V20a1 1 0 0 1-1 1h-4v-6h-5v6h-4a1 1 0 0 1-1-1v-7.9H3.2c-.5 0-.8-.6-.4-.9z"/>'
  };
  const hueOf = (s) => { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) % 360; return 318 + (h % 40); }; // Rosa-Töne

  const list = [...places.filter((p) => p.pinned), ...places.filter((p) => !p.pinned)];
  $("#journal-count").textContent = `${places.length} stories, newest first. Tap a tile to read it on the map.`;

  const tile = (p) => {
    const n = (p.instagram || []).length;
    const slug = slugify(p.name);
    return `
      <li class="tile-item" data-search="${escapeHtml((p.name + " " + p.country + " " + p.date).toLowerCase())}">
        <a class="tile${p.image ? " has-image" : ""}" href="index.html#${slug}" style="--h:${hueOf(p.name)}">
          ${p.image ? `<img class="tile-img" src="${escapeHtml(p.image)}" alt="" loading="lazy">` : ""}
          <span class="tile-top mono"><span>${escapeHtml(p.date)}</span>${MARKERS[p.marker] ? `<span class="tile-marker"><svg class="marker-icon" viewBox="0 0 24 24" aria-hidden="true">${MARKERS[p.marker]}</svg></span>` : ""}</span>
          <span class="tile-bottom">
            <span class="tile-text">
              <span class="tile-name">${escapeHtml(p.name)}</span>
              <span class="tile-meta">${[p.country !== p.name ? escapeHtml(p.country) : "", n ? `${n} ${n === 1 ? "post" : "posts"}` : ""].filter(Boolean).join(" · ")}</span>
            </span>
            ${p.thumb ? `<img class="tile-thumb" src="${escapeHtml(p.thumb)}" alt="" width="150" height="150" loading="lazy" decoding="async">` : ""}
          </span>
        </a>
      </li>`;
  };
  $("#tiles").innerHTML = list.map(tile).join("");

  const search = $("#tile-search");
  const items = [...document.querySelectorAll(".tile-item")];
  search.addEventListener("input", () => {
    const q = search.value.trim().toLowerCase();
    let shown = 0;
    items.forEach((li) => { const ok = !q || li.dataset.search.includes(q); li.hidden = !ok; if (ok) shown++; });
    $("#tiles-empty").hidden = shown > 0;
  });
  $("#year").textContent = new Date().getFullYear();

  /* Hell / Dunkel */
  const themeBtn = $(".theme-toggle");
  const root = document.documentElement;
  const ICON = {
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6"/>',
    moon: '<path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7z"/>'
  };
  const getTheme = () => root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  function applyTheme(t) {
    root.setAttribute("data-theme", t);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", t === "dark" ? "#0e0a0c" : "#fbf8f9");
    themeBtn.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${t === "dark" ? ICON.sun : ICON.moon}</svg>`;
    themeBtn.setAttribute("aria-label", t === "dark" ? "Switch to light mode" : "Switch to dark mode");
  }
  applyTheme(getTheme());
  themeBtn.addEventListener("click", () => {
    const t = getTheme() === "dark" ? "light" : "dark";
    applyTheme(t);
    try { localStorage.setItem("theme", t); } catch (e) { /* ignorieren */ }
  });

  /* Header & Menü */
  const header = $(".site-header");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  const toggle = $(".menu-toggle");
  const nav = $("#site-nav");
  const setMenu = (open) => { toggle.setAttribute("aria-expanded", String(open)); nav.classList.toggle("is-open", open); };
  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("is-open")) { setMenu(false); toggle.focus(); }
  });
})();
