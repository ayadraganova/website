// Automatisch erzeugt aus _i18n/zh.js von _tools/build.mjs – nicht von Hand ändern.
(function () {
var L = {"lang":"zh","ui":{"Skip to content":"跳到正文","Menu":"菜单","Main navigation":"主导航","Map":"地图","Journal":"游记","About":"关于我","Contact":"联系","Switch to dark mode":"切换到深色模式","Switch to light mode":"切换到浅色模式","Home":"首页","Breadcrumb":"面包屑导航","Privacy":"隐私","Back to the map":"返回地图","Aya Draganova, home":"Aya Draganova，首页","Language":"语言","{where}: Travel Tips & Top 3 Foods – Aya Draganova":"{where}：旅行建议与三大必吃美食 – Aya Draganova","{n} Instagram post":"{n} 条 Instagram 帖子","{n} Instagram posts":"{n} 条 Instagram 帖子","What I recommend":"我的推荐","My top {n} foods":"我的 {n} 大必吃美食","On Instagram":"Instagram 上","There is an Instagram post for this story.":"这篇游记有一条 Instagram 帖子。","There are {n} Instagram posts for this story.":"这篇游记有 {n} 条 Instagram 帖子。","They load from Instagram, which shares your IP address with Meta.":"帖子从 Instagram 加载，你的 IP 地址会因此被传给 Meta。","Show post":"显示帖子","Show {n} posts":"显示 {n} 条帖子","Open on Instagram ↗":"在 Instagram 上打开 ↗","Liked this postcard?":"喜欢这张明信片吗？","New trips show up on Instagram first.":"新的旅行会先发在 Instagram 上。","Been to {place} yourself? Send me your best tip.":"你也去过{place}吗？把你最好的建议发给我吧。","Follow {handle}":"关注 {handle}","Email me a tip":"发邮件给我建议","Tip for {place}":"关于{place}的建议","More stories nearby":"附近的更多游记","← Previous":"← 上一篇","Next →":"下一篇 →","More stories":"更多游记","Open on the big map →":"在大地图上查看 →","Map: {place}":"地图：{place}","Stay in touch":"保持联系","All":"全部","Choose a place":"选择地点","Loading post":"正在加载帖子","Instagram post":"Instagram 帖子","Instagram post from {place}":"来自{place}的 Instagram 帖子","Port":"港口","Stop":"站","{n} ports":"{n} 个港口","{n} stops":"{n} 站","{n} countries":"{n} 个国家","Ports":"港口","Stops":"站点","Countries":"国家","PORT OF CALL":"停靠港","ROAD TRIP":"公路旅行","Set sail":"启航","Hit the road":"出发","My first-cruise tips":"第一次坐邮轮的建议","My road-trip tips":"我的公路旅行建议","Liked this voyage?":"喜欢这段航程吗？","Liked this road trip?":"喜欢这次公路旅行吗？","Been on a Caribbean cruise yourself? Send me your best tip.":"你也坐过加勒比邮轮吗？把你最好的建议发给我吧。","Done this road trip yourself? Send me your best tip.":"你也走过这条路线吗？把你最好的建议发给我吧。","Tip for my next cruise":"给我下一次邮轮旅行的建议","Tip for my next road trip":"给我下一次公路旅行的建议","⚓ {n} ports later: back home, already planning the next one.":"⚓ {n} 个港口之后：回到家，已经在计划下一次了。","🚗 {n} stops later: back in {place}, already planning the next one.":"🚗 {n} 站之后：回到{place}，已经在计划下一次了。","🚗 {n} stops later: road trip done, already planning the next one.":"🚗 {n} 站之后：公路旅行结束，已经在计划下一次了。","km port to port":"港口间公里数","km, straight line":"公里（直线距离）","Port {n} of {total}":"第 {n} 个港口，共 {total} 个","Stop {n} of {total}":"第 {n} 站，共 {total} 站","Ferry from {place}":"从{place}乘渡轮","Tips":"建议","Photos":"照片","What I ate":"我吃了什么","{place} on Instagram ↗":"Instagram 上的{place} ↗","→ My {date} story from {place}":"→ 我 {date} 年的{place}游记","Route map of the trip: {list}":"旅行路线图：{list}","Ports of call":"停靠港","This story moved":"这篇游记已移动","Read the story":"阅读游记","Close preview":"关闭预览","Close story":"关闭游记","Open as page ↗":"以页面打开 ↗","{n} ports of call":"{n} 个停靠港","Open the full voyage":"查看完整航程","Open the whole road trip":"查看完整公路旅行","Cruise":"邮轮","Highlight":"精选","All {n} stories":"全部 {n} 篇游记","My home":"我的家","My home country":"我的祖国","Road trip":"公路旅行","Portrait of {name}":"{name} 的照片","Email":"电子邮件","{n} of {total} countries":"{total} 个国家中的 {n} 个","{n} stories: {list}. Zoom in":"{n} 篇游记：{list}。放大","{n} stories, newest first. Tap a tile to read the story.":"共 {n} 篇游记，最新的在前。点击卡片阅读游记。","{n} post":"{n} 条帖子","{n} posts":"{n} 条帖子"}};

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
