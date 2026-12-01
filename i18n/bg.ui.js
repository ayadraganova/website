// Automatisch erzeugt aus _i18n/bg.js von _tools/build.mjs – nicht von Hand ändern.
(function () {
var L = {"lang":"bg","ui":{"Skip to content":"Към съдържанието","Menu":"Меню","Main navigation":"Основна навигация","Map":"Карта","Journal":"Дневник","About":"За мен","Contact":"Контакт","Switch to dark mode":"Включи тъмен режим","Switch to light mode":"Включи светъл режим","Home":"Начало","Breadcrumb":"Навигационна пътека","Privacy":"Поверителност","Back to the map":"Обратно към картата","Aya Draganova, home":"Ая Драганова, начало","Language":"Език","{where}: Travel Tips & Top 3 Foods – Aya Draganova":"{where}: съвети за пътуване и топ 3 ястия – Ая Драганова","{n} Instagram post":"{n} публикация в Instagram","{n} Instagram posts":"{n} публикации в Instagram","What I recommend":"Какво препоръчвам","My top {n} foods":"Моите топ {n} ястия","On Instagram":"В Instagram","There is an Instagram post for this story.":"Към тази история има публикация в Instagram.","There are {n} Instagram posts for this story.":"Към тази история има {n} публикации в Instagram.","They load from Instagram, which shares your IP address with Meta.":"Те се зареждат от Instagram, който предава твоя IP адрес на Meta.","Show post":"Покажи публикацията","Show {n} posts":"Покажи {n} публикации","Open on Instagram ↗":"Отвори в Instagram ↗","Liked this postcard?":"Хареса ли ти тази картичка?","New trips show up on Instagram first.":"Новите пътувания първо се появяват в Instagram.","Been to {place} yourself? Send me your best tip.":"Бил ли си в {place}? Изпрати ми най-добрия си съвет.","Follow {handle}":"Последвай {handle}","Email me a tip":"Изпрати ми съвет","Tip for {place}":"Съвет за {place}","More stories nearby":"Още истории наблизо","← Previous":"← Предишна","Next →":"Следваща →","More stories":"Още истории","Open on the big map →":"Отвори на голямата карта →","Map: {place}":"Карта: {place}","Stay in touch":"Да останем във връзка","All":"Всички","Choose a place":"Избери място","Loading post":"Публикацията се зарежда","Instagram post":"Публикация в Instagram","Instagram post from {place}":"Публикация в Instagram от {place}","Port":"Пристанище","Stop":"Спирка","{n} ports":"{n} пристанища","{n} stops":"{n} спирки","{n} countries":"{n} държави","Ports":"Пристанища","Stops":"Спирки","Countries":"Държави","PORT OF CALL":"ПРИСТАНИЩЕ","ROAD TRIP":"ПЪТЕШЕСТВИЕ","Set sail":"Отплаваме","Hit the road":"Тръгваме","My first-cruise tips":"Моите съвети за първи круиз","My road-trip tips":"Моите съвети за пътешествието","Liked this voyage?":"Хареса ли ти това пътешествие?","Liked this road trip?":"Хареса ли ти това пътешествие?","Been on a Caribbean cruise yourself? Send me your best tip.":"Бил ли си на круиз в Карибите? Изпрати ми най-добрия си съвет.","Done this road trip yourself? Send me your best tip.":"Минал ли си по този маршрут? Изпрати ми най-добрия си съвет.","Tip for my next cruise":"Съвет за следващия ми круиз","Tip for my next road trip":"Съвет за следващото ми пътешествие","⚓ {n} ports later: back home, already planning the next one.":"⚓ {n} пристанища по-късно: отново у дома и вече планирам следващото.","🚗 {n} stops later: back in {place}, already planning the next one.":"🚗 {n} спирки по-късно: обратно в {place} и вече планирам следващото.","🚗 {n} stops later: road trip done, already planning the next one.":"🚗 {n} спирки по-късно: пътешествието свърши, а аз вече планирам следващото.","km port to port":"км между пристанищата","km, straight line":"км по права линия","Port {n} of {total}":"Пристанище {n} от {total}","Stop {n} of {total}":"Спирка {n} от {total}","Ferry from {place}":"С ферибот от {place}","Tips":"Съвети","Photos":"Снимки","What I ate":"Какво ядох","{place} on Instagram ↗":"{place} в Instagram ↗","→ My {date} story from {place}":"→ Моята история от {place} ({date})","Route map of the trip: {list}":"Карта на маршрута: {list}","Ports of call":"Пристанища по пътя","This story moved":"Тази история се премести","Read the story":"Прочети историята","Close preview":"Затвори прегледа","Close story":"Затвори историята","Open as page ↗":"Отвори като страница ↗","{n} ports of call":"{n} пристанища по пътя","Open the full voyage":"Виж цялото пътешествие","Open the whole road trip":"Виж цялото пътешествие","Cruise":"Круиз","Highlight":"Акцент","All {n} stories":"Всички {n} истории","My home":"Моят дом","My home country":"Моята родина","Road trip":"Пътешествие","Portrait of {name}":"Портрет на {name}","Email":"Имейл","{n} of {total} countries":"{n} от {total} държави","{n} stories: {list}. Zoom in":"{n} истории: {list}. Приближи","{n} stories, newest first. Tap a tile to read the story.":"{n} истории, първо най-новите. Докосни плочка, за да прочетеш историята.","{n} post":"{n} публикация","{n} posts":"{n} публикации"}};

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
