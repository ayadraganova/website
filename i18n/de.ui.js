// Automatisch erzeugt aus _i18n/de.js von _tools/build.mjs – nicht von Hand ändern.
(function () {
var L = {"lang":"de","ui":{"Skip to content":"Zum Inhalt springen","Menu":"Menü","Main navigation":"Hauptnavigation","Map":"Karte","Journal":"Journal","About":"Über mich","Contact":"Kontakt","Switch to dark mode":"Dunklen Modus einschalten","Switch to light mode":"Hellen Modus einschalten","Home":"Start","Breadcrumb":"Brotkrümelnavigation","Privacy":"Datenschutz","Back to the map":"Zurück zur Karte","Aya Draganova, home":"Aya Draganova, Startseite","Language":"Sprache","{where}: Travel Tips & Top 3 Foods – Aya Draganova":"{where}: Reisetipps & Top 3 Gerichte – Aya Draganova","{n} Instagram post":"{n} Instagram-Post","{n} Instagram posts":"{n} Instagram-Posts","What I recommend":"Meine Tipps","My top {n} foods":"Meine Top {n} Gerichte","On Instagram":"Auf Instagram","There is an Instagram post for this story.":"Zu dieser Story gibt es einen Instagram-Post.","There are {n} Instagram posts for this story.":"Zu dieser Story gibt es {n} Instagram-Posts.","They load from Instagram, which shares your IP address with Meta.":"Sie werden von Instagram geladen, dabei wird deine IP-Adresse an Meta übermittelt.","Show post":"Post anzeigen","Show {n} posts":"{n} Posts anzeigen","Open on Instagram ↗":"Auf Instagram öffnen ↗","Liked this postcard?":"Hat dir diese Postkarte gefallen?","New trips show up on Instagram first.":"Neue Reisen gibt es zuerst auf Instagram.","Been to {place} yourself? Send me your best tip.":"Warst du selbst schon in {place}? Schick mir deinen besten Tipp.","Follow {handle}":"{handle} folgen","Email me a tip":"Tipp per E-Mail","Tip for {place}":"Tipp für {place}","More stories nearby":"Weitere Stories in der Nähe","← Previous":"← Zurück","Next →":"Weiter →","More stories":"Weitere Stories","Open on the big map →":"Auf der großen Karte öffnen →","Map: {place}":"Karte: {place}","Stay in touch":"In Kontakt bleiben","All":"Alle","Choose a place":"Ort auswählen","Loading post":"Post wird geladen","Instagram post":"Instagram-Post","Instagram post from {place}":"Instagram-Post aus {place}","Port":"Hafen","Stop":"Stopp","{n} ports":"{n} Häfen","{n} stops":"{n} Stopps","{n} countries":"{n} Länder","Ports":"Häfen","Stops":"Stopps","Countries":"Länder","PORT OF CALL":"ANLAUFHAFEN","ROAD TRIP":"ROADTRIP","Set sail":"Leinen los","Hit the road":"Los geht's","My first-cruise tips":"Meine Tipps für die erste Kreuzfahrt","My road-trip tips":"Meine Roadtrip-Tipps","Liked this voyage?":"Hat dir diese Reise gefallen?","Liked this road trip?":"Hat dir dieser Roadtrip gefallen?","Been on a Caribbean cruise yourself? Send me your best tip.":"Warst du selbst schon auf einer Karibik-Kreuzfahrt? Schick mir deinen besten Tipp.","Done this road trip yourself? Send me your best tip.":"Bist du diese Strecke selbst schon gefahren? Schick mir deinen besten Tipp.","Tip for my next cruise":"Tipp für meine nächste Kreuzfahrt","Tip for my next road trip":"Tipp für meinen nächsten Roadtrip","⚓ {n} ports later: back home, already planning the next one.":"⚓ {n} Häfen später: wieder zu Hause und schon die nächste Reise im Kopf.","🚗 {n} stops later: back in {place}, already planning the next one.":"🚗 {n} Stopps später: zurück in {place} und schon den nächsten Trip im Kopf.","🚗 {n} stops later: road trip done, already planning the next one.":"🚗 {n} Stopps später: Roadtrip geschafft und schon den nächsten im Kopf.","km port to port":"km von Hafen zu Hafen","km, straight line":"km Luftlinie","Port {n} of {total}":"Hafen {n} von {total}","Stop {n} of {total}":"Stopp {n} von {total}","Ferry from {place}":"Fähre ab {place}","Tips":"Tipps","Photos":"Fotos","What I ate":"Was ich gegessen habe","{place} on Instagram ↗":"{place} auf Instagram ↗","→ My {date} story from {place}":"→ Meine Story aus {place} von {date}","Route map of the trip: {list}":"Routenkarte der Reise: {list}","Ports of call":"Anlaufhäfen","This story moved":"Diese Story ist umgezogen","Read the story":"Story lesen","Close preview":"Vorschau schließen","Close story":"Story schließen","Open as page ↗":"Als Seite öffnen ↗","{n} ports of call":"{n} Anlaufhäfen","Open the full voyage":"Die ganze Reise ansehen","Open the whole road trip":"Den ganzen Roadtrip ansehen","Cruise":"Kreuzfahrt","Highlight":"Highlight","All {n} stories":"Alle {n} Stories","My home":"Mein Zuhause","My home country":"Mein Heimatland","Road trip":"Roadtrip","Portrait of {name}":"Porträt von {name}","Email":"E-Mail","{n} of {total} countries":"{n} von {total} Ländern","{n} stories: {list}. Zoom in":"{n} Stories: {list}. Hineinzoomen","{n} stories, newest first. Tap a tile to read the story.":"{n} Stories, die neuesten zuerst. Tippe auf eine Kachel, um die Story zu lesen.","{n} post":"{n} Post","{n} posts":"{n} Posts"}};

window.I18N_LANG = L.lang;
window.t = function (s, v) {
  var r = Object.prototype.hasOwnProperty.call(L.ui, s) ? L.ui[s] : s;
  return v ? String(r).replace(/\{(\w+)\}/g, function (m, k) { return v[k] != null ? v[k] : m; }) : r;
};
// Bilder liegen eine Ebene höher als die Sprachordner (de/, bg/, zh/)
var up = function (u) { return u && !/^(\/|[a-z]+:|\.\.\/)/.test(u) ? "../" + u : u; };
if (typeof places !== "undefined") places.forEach(function (p) { p.thumb = up(p.thumb); p.image = up(p.image); });
if (typeof profile !== "undefined") profile.photo = up(profile.photo);
if (L.places && typeof places !== "undefined") {
  var slug = function (s) { return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""); };
  var foods = function (f) { return f.map(function (x) { return { name: x[0], note: x[1] }; }); };
  places.forEach(function (p) {
    p.slug = slug(p.name);
    (p.stops || []).forEach(function (s) { s.slug = slug(s.name); });
    var tr = L.places[p.slug];
    if (!tr) return;
    ["name", "country", "title", "text", "date"].forEach(function (k) { if (tr[k]) p[k] = tr[k]; });
    if (tr.recommend) p.recommend = tr.recommend;
    if (tr.foods) p.foods = foods(tr.foods);
    (p.stops || []).forEach(function (s) {
      var ts = tr.stops && tr.stops[s.slug];
      if (!ts) return;
      ["name", "country", "text"].forEach(function (k) { if (ts[k]) s[k] = ts[k]; });
      if (ts.recommend) s.recommend = ts.recommend;
      if (ts.foods) s.foods = foods(ts.foods);
    });
  });
}
if (L.profile && typeof profile !== "undefined") {
  profile.intro = L.profile.intro || profile.intro;
  profile.bio = L.profile.bio || profile.bio;
  (profile.facts || []).forEach(function (f) {
    var tr = L.profile.facts && L.profile.facts[f.label];
    if (tr) { f.label = tr[0]; if (tr[1]) f.value = tr[1]; }
  });
}
})();
