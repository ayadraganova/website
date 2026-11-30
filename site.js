// Gemeinsames Skript für journal.html, privacy.html und die Berichtsseiten (stories/<ort>/):
// Hell/Dunkel, Header, Menü, Jahr im Footer und Instagram-Posts, die erst nach einem Klick laden.
(() => {
  "use strict";
  const $ = (s, el = document) => el.querySelector(s);
  const tr = window.t || ((s, v) => (v ? String(s).replace(/\{(\w+)\}/g, (m, k) => (v[k] != null ? v[k] : m)) : s));
  const escapeHtml = (s = "") =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* Jahr */
  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();

  /* Hell / Dunkel */
  const themeBtn = $(".theme-toggle");
  const root = document.documentElement;
  const ICON = {
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6"/>',
    moon: '<path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7z"/>'
  };
  const getTheme = () => (root.getAttribute("data-theme") === "dark" ? "dark" : "light");
  function applyTheme(t) {
    root.setAttribute("data-theme", t);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", t === "dark" ? "#0e0a0c" : "#fbf8f9");
    if (!themeBtn) return;
    themeBtn.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${t === "dark" ? ICON.sun : ICON.moon}</svg>`;
    themeBtn.setAttribute("aria-label", tr(t === "dark" ? "Switch to light mode" : "Switch to dark mode"));
  }
  applyTheme(getTheme());
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const t = getTheme() === "dark" ? "light" : "dark";
      applyTheme(t);
      try { localStorage.setItem("theme", t); } catch (e) { /* ignorieren */ }
    });
  }

  /* Header & Menü */
  const header = $(".site-header");
  if (header) {
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }
  const toggle = $(".menu-toggle");
  const nav = $("#site-nav");
  if (toggle && nav) {
    const setMenu = (open) => { toggle.setAttribute("aria-expanded", String(open)); nav.classList.toggle("is-open", open); };
    toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && nav.classList.contains("is-open")) { setMenu(false); toggle.focus(); }
    });
  }

  /* Instagram: erst nach Klick laden (dann für den Rest des Besuchs automatisch) */
  const box = $(".reader-insta[data-insta]");
  if (!box) return;
  let items = [];
  try { items = JSON.parse(box.dataset.insta); } catch (e) { return; }
  let ok = false;
  try { ok = sessionStorage.getItem("insta-ok") === "1"; } catch (e) { /* ignorieren */ }

  const posts = (list) => list.map((i) => `
    <figure class="insta-post">
      ${i.place ? `<figcaption class="mono">${escapeHtml(i.place)}${i.year ? ` · ${escapeHtml(String(i.year))}` : ""}</figcaption>` : ""}
      <div class="insta-frame is-loading">
        <div class="insta-loader" role="status"><span class="insta-spinner" aria-hidden="true"></span><span class="mono">${escapeHtml(tr("Loading post"))}</span></div>
        <iframe src="${escapeHtml(i.url)}embed/" title="${escapeHtml(i.place ? tr("Instagram post from {place}", { place: i.place }) : tr("Instagram post"))}" loading="lazy" scrolling="no" allowtransparency="true"></iframe>
      </div>
      <a class="insta-open mono" href="${escapeHtml(i.url)}" target="_blank" rel="noopener">${escapeHtml(tr("Open on Instagram ↗"))}</a>
    </figure>`).join("");

  function watchLoad() {
    box.querySelectorAll(".insta-frame.is-loading iframe").forEach((f) =>
      f.addEventListener("load", () => {
        setTimeout(() => { if (f.parentElement.classList.contains("is-loading")) f.parentElement.classList.replace("is-loading", "is-slow"); }, 5000);
      }, { once: true })
    );
  }

  function show() {
    const places = [...new Set(items.map((i) => i.place).filter(Boolean))];
    box.innerHTML = `
      <p class="eyebrow">${escapeHtml(tr("On Instagram"))}</p>
      ${places.length > 1 ? `
      <div class="insta-filter" role="group" aria-label="${escapeHtml(tr("Choose a place"))}">
        <button type="button" class="insta-chip is-on" data-place="" aria-pressed="true">${escapeHtml(tr("All"))} <span>${items.length}</span></button>
        ${places.map((pl) => `<button type="button" class="insta-chip" data-place="${escapeHtml(pl)}" aria-pressed="false">${escapeHtml(pl)} <span>${items.filter((i) => i.place === pl).length}</span></button>`).join("")}
      </div>` : ""}
      <div class="insta-list">${posts(items)}</div>`;
    watchLoad();
    box.querySelectorAll(".insta-chip").forEach((chip) =>
      chip.addEventListener("click", () => {
        const sel = chip.dataset.place;
        box.querySelectorAll(".insta-chip").forEach((c) => { c.classList.toggle("is-on", c === chip); c.setAttribute("aria-pressed", c === chip); });
        $(".insta-list", box).innerHTML = posts(sel ? items.filter((i) => i.place === sel) : items);
        watchLoad();
      })
    );
  }

  // Instagram meldet die Höhe jedes Posts; die Leiste mit Likes und Kommentaren wird abgeschnitten
  const INSTA_FOOTER = 155;
  window.addEventListener("message", (e) => {
    if (e.origin !== "https://www.instagram.com") return;
    let d;
    try { d = typeof e.data === "string" ? JSON.parse(e.data) : e.data; } catch (err) { return; }
    if (!d || d.type !== "MEASURE" || !d.details || !d.details.height) return;
    const frame = [...box.querySelectorAll(".insta-frame iframe")].find((f) => f.contentWindow === e.source);
    if (!frame) return;
    frame.style.height = `${d.details.height}px`;
    frame.parentElement.style.height = `${Math.max(160, d.details.height - INSTA_FOOTER)}px`;
    frame.parentElement.classList.remove("is-loading", "is-slow");
  });

  if (ok) show();
  const btn = $("[data-insta-load]", box);
  if (btn) {
    btn.addEventListener("click", () => {
      try { sessionStorage.setItem("insta-ok", "1"); } catch (e) { /* ignorieren */ }
      show();
      const first = box.querySelector(".insta-chip, .insta-open");
      if (first) first.focus({ preventScroll: true });
    });
  }
})();
