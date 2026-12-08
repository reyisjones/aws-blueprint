/* Language support. English is the source; Spanish comes from overlay files:
   js/i18n-es.js (interface, course titles, practice, cheatsheets) and
   lessons-es/<lesson>.js (one per lesson). Missing text falls back to English. */
window.AWSL = window.AWSL || {};

(function () {
  AWSL.es = AWSL.es || { ui: {}, modules: {}, titles: {}, lessons: {}, practice: {}, cheatsheets: {}, templates: {} };

  function stored() { try { return localStorage.getItem("awsl.lang"); } catch (e) { return null; } }
  var nav = (typeof navigator !== "undefined" && navigator.language) || "en";
  AWSL.lang = stored() || (/^es\b/i.test(nav) ? "es" : "en");
  if (AWSL.lang !== "es") AWSL.lang = "en";

  var cache = {};
  AWSL.setLang = function (l) {
    AWSL.lang = l === "es" ? "es" : "en";
    cache = {};
    try { localStorage.setItem("awsl.lang", AWSL.lang); } catch (e) {}
  };

  /* Translate an interface string. English text is the key; {name} placeholders are filled from vars. */
  AWSL.T = function (s, vars) {
    var out = AWSL.lang === "es" && AWSL.es.ui[s] !== undefined ? AWSL.es.ui[s] : s;
    if (vars) out = out.replace(/\{(\w+)\}/g, function (m, k) { return vars[k] !== undefined ? vars[k] : m; });
    return out;
  };
  AWSL.registerLessonEs = function (id, data) { AWSL.es.lessons[id] = data; cache = {}; };

  AWSL.moduleTitle = function (m) { return AWSL.lang === "es" && AWSL.es.modules[m.n] || m.title; };
  AWSL.lessonTitle = function (id, fallback) {
    if (AWSL.lang !== "es") return fallback;
    return (AWSL.es.lessons[id] && AWSL.es.lessons[id].t) || AWSL.es.titles[id] || fallback;
  };

  /* A lesson in the current language: a copy with the Spanish overlay applied. */
  AWSL.L = function (id) {
    var base = AWSL.lessons[id], o = AWSL.es.lessons[id];
    if (!base || AWSL.lang !== "es" || !o) return base;
    if (cache[id]) return cache[id];
    var L = {};
    Object.keys(base).forEach(function (k) { L[k] = base[k]; });
    L.title = o.t || base.title;
    L.subtitle = o.s || base.subtitle;
    if (o.learn) L.learn = base.learn.map(function (l, i) { return { step: l.step, text: o.learn[i] || l.text }; });
    if (o.legend) L.legend = base.legend.map(function (l, i) { return { kind: l.kind, label: o.legend[i] || l.label }; });
    if (o.metrics) L.metrics = base.metrics.map(function (m, i) { return { id: m.id, label: o.metrics[i] || m.label }; });
    L.steps = base.steps.map(function (s, i) {
      var e = (o.steps || [])[i], c = {};
      Object.keys(s).forEach(function (k) { c[k] = s[k]; });
      if (!e) return c;
      if (e.short) c.short = e.short;
      if (e.title) c.title = e.title;
      if (e.body) c.body = e.body;
      if (e.key) c.key = e.key;
      if (e.code && s.code) { c.code = {}; Object.keys(s.code).forEach(function (k) { c.code[k] = s.code[k]; }); c.code.title = e.code; }
      if (e.m && s.metrics) { c.metrics = {}; Object.keys(s.metrics).forEach(function (k) { c.metrics[k] = e.m[k] !== undefined ? e.m[k] : s.metrics[k]; }); }
      return c;
    });
    var sc = base.scene, nodes = o.nodes || {}, edges = o.edges || {};
    function relabel(n) {
      var t = nodes[n.id]; if (!t) return n;
      var c = {}; Object.keys(n).forEach(function (k) { c[k] = n[k]; });
      if (t[0]) c.label = t[0];
      if (t[1] !== undefined && t[1] !== null) c.sub = t[1];
      return c;
    }
    L.scene = { w: sc.w, h: sc.h, groups: (sc.groups || []).map(relabel), nodes: sc.nodes.map(relabel),
                edges: sc.edges.map(function (e) {
                  if (edges[e.id] === undefined) return e;
                  var c = {}; Object.keys(e).forEach(function (k) { c[k] = e[k]; }); c.label = edges[e.id]; return c;
                }) };
    Object.keys(sc).forEach(function (k) { if (!(k in L.scene)) L.scene[k] = sc[k]; });
    cache[id] = L;
    return L;
  };

  /* Practice exercise and cheatsheet in the current language. */
  AWSL.localExercise = function (x) {
    var o = AWSL.lang === "es" && AWSL.es.practice[x.id];
    if (!o) return x;
    var c = {}; Object.keys(x).forEach(function (k) { c[k] = x[k]; });
    c.title = o.title || x.title; c.task = o.task || x.task; c.hint = o.hint || x.hint;
    if (o.choices) c.choices = x.choices.map(function (choice, i) { return Object.assign({}, choice, o.choices[i]); });
    if (o.goals) c.goals = x.goals.map(function (g, i) { var h = {}; Object.keys(g).forEach(function (k) { h[k] = g[k]; }); h.label = o.goals[i] || g.label; return h; });
    return c;
  };
  AWSL.localSheet = function (sh) {
    var o = AWSL.lang === "es" && AWSL.es.cheatsheets[sh.id];
    if (!o) return sh;
    var c = {}; Object.keys(sh).forEach(function (k) { c[k] = sh[k]; });
    c.title = o.title || sh.title; c.intro = o.intro || sh.intro;
    if (o.blocks) c.blocks = sh.blocks.map(function (b, i) {
      var e = o.blocks[i]; if (!e) return b;
      var n = {}; Object.keys(b).forEach(function (k) { n[k] = b[k]; });
      if (e.h) n.h = e.h;
      if (e.p) n.p = e.p;
      if (e.list) n.list = e.list;
      if (e.code && b.code) { n.code = {}; Object.keys(b.code).forEach(function (k) { n.code[k] = b.code[k]; }); n.code.title = e.code; if (e.text) n.code.text = e.text; }
      if (e.table && b.table) { n.table = { wide: b.table.wide, cols: e.table.cols || b.table.cols, rows: e.table.rows || b.table.rows }; }
      return n;
    });
    return c;
  };
})();
