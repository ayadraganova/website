const map = L.map("map", { worldCopyJump: true, minZoom: 2 }).setView([30, 10], 2);

L.tileLayer("https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png", {
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
  maxZoom: 18
}).addTo(map);

const pinIcon = L.divIcon({
  className: "",
  html: '<div class="pin"></div>',
  iconSize: [22, 22],
  iconAnchor: [11, 11]
});

const post = document.getElementById("post");
const chips = document.getElementById("chips");

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function showPlace(place, chip) {
  const paragraphs = place.text
    .split(/\n\n+/)
    .map(p => `<p>${escapeHtml(p)}</p>`)
    .join("");
  const image = place.image
    ? `<img src="${escapeHtml(place.image)}" alt="${escapeHtml(place.name)}">`
    : "";

  post.innerHTML = `
    <p class="post-meta">${escapeHtml(place.name)}, ${escapeHtml(place.country)} · ${escapeHtml(place.date)}</p>
    <h3>${escapeHtml(place.title)}</h3>
    ${image}
    ${paragraphs}
  `;
  post.classList.add("active");

  document.querySelectorAll(".chip").forEach(c => c.classList.remove("selected"));
  if (chip) chip.classList.add("selected");

  post.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

places.forEach(place => {
  const chip = document.createElement("button");
  chip.className = "chip";
  chip.textContent = place.name;
  chips.appendChild(chip);

  const marker = L.marker([place.lat, place.lng], { icon: pinIcon, title: place.name }).addTo(map);
  marker.bindTooltip(place.name, { direction: "top", offset: [0, -10] });

  const open = () => showPlace(place, chip);
  marker.on("click", open);
  chip.addEventListener("click", () => {
    map.flyTo([place.lat, place.lng], 5);
    open();
  });
});

document.getElementById("count").textContent = places.length;
