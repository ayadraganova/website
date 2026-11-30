// Seite "All stories": eine Kachel pro Bericht. Ein Klick öffnet die Seite des Berichts (stories/<ort>/).
// Hell/Dunkel, Menü und Jahr kommen aus site.js.
(() => {
  "use strict";
  const $ = (s) => document.querySelector(s);
  const escapeHtml = (s = "") =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const slugify = (s) =>
    s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  const MARKERS = {
    heart: '<path d="M12 20.5s-7.6-4.6-9.6-9.3C.9 7.7 3.1 4 6.8 4c2.2 0 3.7 1.2 5.2 3 1.5-1.8 3-3 5.2-3 3.7 0 5.9 3.7 4.4 7.2-2 4.7-9.6 9.3-9.6 9.3z"/>',
    home: '<path d="M2.8 11.2 12 3.6l9.2 7.6c.4.3.1.9-.4.9H19.5V20a1 1 0 0 1-1 1h-4v-6h-5v6h-4a1 1 0 0 1-1-1v-7.9H3.2c-.5 0-.8-.6-.4-.9z"/>',
    ship: '<path d="M2.5 13.5h19l-2.7 5a2 2 0 0 1-1.8 1H7a2 2 0 0 1-1.8-1zM5.5 12.5v-2.8a1 1 0 0 1 1-1h11a1 1 0 0 1 1 1v2.8zM9.5 7.7V5.2a1 1 0 0 1 1-1h3.5v3.5z"/>',
    car: '<path d="M2.5 16.5v-4c0-1 .6-1.8 1.6-2.1l1.9-.5 2.1-3.7A2 2 0 0 1 9.8 5h4.4a2 2 0 0 1 1.7 1.2l2.1 3.7 1.9.5c1 .3 1.6 1.1 1.6 2.1v4z"/><circle cx="7.3" cy="17.6" r="2.4"/><circle cx="16.7" cy="17.6" r="2.4"/>'
  };
  const hueOf = (s) => { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) % 360; return 318 + (h % 40); }; // Rosa-Töne

  const list = [...places.filter((p) => p.pinned), ...places.filter((p) => !p.pinned)];
  $("#journal-count").textContent = `${places.length} stories, newest first. Tap a tile to read the story.`;

  const tile = (p) => {
    const stops = p.stops || [];
    const n = (p.instagram || []).length + stops.reduce((a, s) => a + (s.instagram || []).length, 0);
    const slug = slugify(p.name);
    return `
      <li class="tile-item" data-search="${escapeHtml([p.name, p.country, p.date, ...stops.flatMap((s) => [s.name, s.country])].join(" ").toLowerCase())}">
        <a class="tile${p.image ? " has-image" : ""}" href="stories/${slug}/" style="--h:${hueOf(p.name)}">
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
})();
