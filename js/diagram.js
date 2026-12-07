/* Step-through diagram engine.
   A lesson describes a scene (groups, nodes, edges). Each step says what is
   visible, what is in focus, which arrows carry animated traffic, and the
   status of pipeline jobs. The engine draws the scene once in SVG and then
   only toggles classes, so moving between steps animates smoothly. */
window.AWSL = window.AWSL || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";
  var FLOW_COLORS = { request: "var(--flow-request)", response: "var(--flow-response)",
                      deploy: "var(--flow-deploy)", error: "var(--flow-error)" };

  function el(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) if (attrs[k] !== undefined && attrs[k] !== null) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function overlap(a1, a2, b1, b2) { return Math.min(a2, b2) - Math.max(a1, b1); }
  function iconPath(parent, name, x, y, size, cls) {
    var s = size / 24;
    var g = el("g", { transform: "translate(" + x + " " + y + ") scale(" + s + ")", "class": cls || "" }, parent);
    el("path", { d: AWSL.icons[name] || AWSL.icons.doc, fill: "none", stroke: "currentColor",
                 "stroke-width": 1.8, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
    return g;
  }

  /* Choose where an arrow leaves box a and enters box b. */
  function anchors(a, b, dir) {
    var ac = { x: a.x + a.w / 2, y: a.y + a.h / 2 }, bc = { x: b.x + b.w / 2, y: b.y + b.h / 2 };
    var ox = overlap(a.x, a.x + a.w, b.x, b.x + b.w), oy = overlap(a.y, a.y + a.h, b.y, b.y + b.h);
    var vertical;
    if (dir === "h") vertical = false;
    else if (dir === "v") vertical = true;
    else if (oy > 0 && ox <= 0) vertical = false;
    else if (ox > 0 && oy <= 0) vertical = true;
    else vertical = Math.abs(bc.y - ac.y) / (a.h + b.h) > Math.abs(bc.x - ac.x) / (a.w + b.w);
    if (vertical) {
      var down = bc.y > ac.y;
      var x = ox > 24 ? (Math.max(a.x, b.x) + Math.min(a.x + a.w, b.x + b.w)) / 2 : null;
      return { p0: { x: x === null ? ac.x : x, y: down ? a.y + a.h : a.y }, n0: { x: 0, y: down ? 1 : -1 },
               p3: { x: x === null ? bc.x : x, y: down ? b.y : b.y + b.h }, n3: { x: 0, y: down ? -1 : 1 } };
    }
    var right = bc.x > ac.x;
    var y = oy > 20 ? (Math.max(a.y, b.y) + Math.min(a.y + a.h, b.y + b.h)) / 2 : null;
    return { p0: { x: right ? a.x + a.w : a.x, y: y === null ? ac.y : y }, n0: { x: right ? 1 : -1, y: 0 },
             p3: { x: right ? b.x : b.x + b.w, y: y === null ? bc.y : y }, n3: { x: right ? -1 : 1, y: 0 } };
  }

  function bezierPoint(p0, p1, p2, p3, t) {
    var u = 1 - t;
    return { x: u * u * u * p0.x + 3 * u * u * t * p1.x + 3 * u * t * t * p2.x + t * t * t * p3.x,
             y: u * u * u * p0.y + 3 * u * u * t * p1.y + 3 * u * t * t * p2.y + t * t * t * p3.y };
  }

  function Diagram(svg, scene) {
    this.svg = svg;
    this.scene = scene;
    this.boxes = Object.create(null);
    this.items = Object.create(null);      // id -> {el, type}
    this.edges = [];
    this.build();
  }

  Diagram.prototype.pathId = function (id) { return "edge-path-" + String(id).replace(/[^A-Za-z0-9_-]/g, function (c) { return "_" + c.charCodeAt(0) + "_"; }); };

  Diagram.prototype.build = function () {
    var svg = this.svg, scene = this.scene, self = this;
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    svg.setAttribute("viewBox", "0 0 " + (scene.w || 960) + " " + (scene.h || 600));
    svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
    this.layers = {
      groups: el("g", { "class": "l-groups" }, svg),
      edges: el("g", { "class": "l-edges" }, svg),
      nodes: el("g", { "class": "l-nodes" }, svg),
      flows: el("g", { "class": "l-flows" }, svg)
    };

    var fits = [];   // [text element, available width]: long labels (often in translations) shrink to fit
    (scene.groups || []).forEach(function (g) {
      self.boxes[g.id] = { x: g.x, y: g.y, w: g.w, h: g.h, type: "group" };
      var gr = el("g", { "class": "grp tone-" + (g.tone || "blue"), "data-id": g.id }, self.layers.groups);
      el("rect", { x: g.x, y: g.y, width: g.w, height: g.h, rx: 6, "class": "grp-box" }, gr);
      var lx = g.x + 14;
      if (g.icon) { iconPath(gr, g.icon, lx, g.y + 9, 16, "grp-icon"); lx += 22; }
      var t = el("text", { x: lx, y: g.y + 22, "class": "grp-label" }, gr);
      t.textContent = g.label;
      if (g.sub) {
        var s = el("tspan", { "class": "grp-sub", dx: 8 }, t);
        s.textContent = g.sub;
      }
      fits.push([t, g.x + g.w - lx - 12]);
      self.items[g.id] = { el: gr, type: "group" };
    });

    (scene.nodes || []).forEach(function (n) {
      var w = n.w || 170, h = n.h || 64;
      self.boxes[n.id] = { x: n.x, y: n.y, w: w, h: h, type: "node" };
      var g = el("g", { "class": "node tone-" + (n.tone || "blue") + (n.ghost ? " ghost" : ""), "data-id": n.id }, self.layers.nodes);
      var inner = el("g", { "class": "node-inner" }, g);
      el("rect", { x: n.x - 4, y: n.y - 4, width: w + 8, height: h + 8, rx: 7, "class": "node-glow" }, inner);
      el("rect", { x: n.x, y: n.y, width: w, height: h, rx: 4, "class": "node-box" }, inner);
      var tile = Math.min(38, h - 18);
      el("rect", { x: n.x + 10, y: n.y + (h - tile) / 2, width: tile, height: tile, rx: 3, "class": "node-tile" }, inner);
      iconPath(inner, n.icon || "app", n.x + 10 + (tile - 22) / 2, n.y + (h - 22) / 2, 22, "node-icon");
      var tx = n.x + 10 + tile + 10;
      var label = el("text", { x: tx, y: n.y + h / 2 + (n.sub ? -3 : 5), "class": "node-label" }, inner);
      label.textContent = n.label;
      fits.push([label, n.x + w - tx - 8]);
      if (n.sub) {
        var sub = el("text", { x: tx, y: n.y + h / 2 + 13, "class": "node-sub" }, inner);
        sub.textContent = n.sub;
        fits.push([sub, n.x + w - tx - 8]);
      }
      // status badge (hidden unless a status is set)
      var b = el("g", { "class": "badge", transform: "translate(" + (n.x + w - 2) + " " + (n.y + 2) + ")" }, inner);
      el("circle", { r: 11, "class": "badge-bg" }, b);
      el("path", { "class": "badge-glyph", d: "" }, b);
      el("circle", { r: 11, "class": "badge-spin", fill: "none" }, b);
      if (n.flag) {   // problem marker (error / warning) at the top-left corner
        var f = el("g", { "class": "flag flag-" + n.flag, transform: "translate(" + (n.x + 2) + " " + (n.y + 2) + ")" }, inner);
        el("path", { d: "M0 -10 L10 8 L-10 8 Z", "class": "flag-bg" }, f);
        el("path", { d: "M0 -3.5v5.5M0 4.6v.4", "class": "flag-t" }, f);   // drawn exclamation mark
      }
      self.items[n.id] = { el: g, type: "node", badge: b };
    });
    function fitAll() {
      fits.forEach(function (f) {
        var t = f[0]; t.style.fontSize = "";
        var len = t.getComputedTextLength ? t.getComputedTextLength() : 0;
        if (len > f[1] && f[1] > 0) t.style.fontSize = (parseFloat(getComputedStyle(t).fontSize) * f[1] / len).toFixed(2) + "px";
      });
    }
    try { fitAll(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitAll); } catch (e) {}

    (scene.edges || []).forEach(function (e) {
      var a = self.boxes[e.from], b = self.boxes[e.to];
      if (!a || !b) { console.warn("Edge with unknown end", e); return; }
      var an = anchors(a, b, e.dir);
      var L = 8;
      if (e.loop) {   // backwards edge (cycle): a loop under both boxes, entering the target from below
        var sx = a.x + a.w / 2, sy = a.y + a.h, tx = b.x + b.w / 2, ty = b.y + b.h;
        var dip = Math.max(sy, ty) + 60;
        an = { p0: { x: sx, y: sy }, n0: { x: 0, y: 1 }, p3: { x: tx, y: ty }, n3: { x: 0, y: 1 } };
        e.curve = (dip - Math.max(sy, ty)) / Math.max(1, Math.hypot(tx - sx, ty + L - sy)) * 1.6;
      }
      var end = { x: an.p3.x + an.n3.x * L, y: an.p3.y + an.n3.y * L };
      var dist = Math.hypot(end.x - an.p0.x, end.y - an.p0.y);
      var c = e.loop ? 90 : Math.max(24, dist * (e.curve === undefined ? 0.42 : e.curve));
      var p1 = { x: an.p0.x + an.n0.x * c, y: an.p0.y + an.n0.y * c };
      var p2 = { x: end.x + an.n3.x * c, y: end.y + an.n3.y * c };
      var d = "M" + an.p0.x + " " + an.p0.y + " C" + p1.x + " " + p1.y + " " + p2.x + " " + p2.y + " " + end.x + " " + end.y;
      var g = el("g", { "class": "edge" + (e.dashed ? " dashed" : "") + (e.broken ? " broken" : ""), "data-id": e.id }, self.layers.edges);
      el("path", { d: d, "class": "edge-line", id: self.pathId(e.id) }, g);
      // arrowhead pointing into the target box
      var tip = an.p3, nx = -an.n3.x, ny = -an.n3.y, px = -ny, py = nx;
      el("path", { "class": "edge-head", d: "M" + tip.x + " " + tip.y + " L" + (tip.x - nx * L + px * 5) + " " + (tip.y - ny * L + py * 5) +
        " L" + (tip.x - nx * L - px * 5) + " " + (tip.y - ny * L - py * 5) + "Z" }, g);
      if (e.label) {
        var m = bezierPoint(an.p0, p1, p2, end, e.labelAt || 0.5);
        var t = el("text", { x: m.x + (e.labelDx || 0), y: m.y + (e.labelDy === undefined ? -6 : e.labelDy),
                             "class": "edge-label", "text-anchor": "middle" }, g);
        t.textContent = e.label;
      }
      self.items[e.id] = { el: g, type: "edge", edge: e };
      self.edges.push(e);
    });
  };

  /* state = { visible:Set, focus:Set|null, flows:[], status:{id:state} } */
  Diagram.prototype.apply = function (state) {
    var self = this, vis = state.visible, focus = state.focus && state.focus.size ? state.focus : null;
    var hiddenEdges = state.hiddenEdges || new Set();
    Object.keys(this.items).forEach(function (id) {
      var it = self.items[id], shown, dim = false;
      if (it.type === "edge") {
        var e = it.edge;
        shown = vis.has(e.from) && vis.has(e.to) && !hiddenEdges.has(id) && (!e.manual || vis.has(id));
        if (focus) dim = !(focus.has(id) || (focus.has(e.from) && focus.has(e.to)));
      } else {
        shown = vis.has(id);
        if (focus) dim = !focus.has(id);
      }
      it.el.classList.toggle("is-hidden", !shown);
      it.el.classList.toggle("is-dim", shown && dim);
      it.el.classList.toggle("is-focus", shown && !!focus && !dim);
      if (it.type === "node") {
        var st = (state.status || {})[id];
        ["run", "ok", "fail", "wait", "skip", "add", "change", "del", "replace", "same", "ignore"].forEach(function (s) { it.el.classList.toggle("st-" + s, st === s); });
        var glyph = { ok: "M-5 0.5l3.5 3.5 6.5-7.5", fail: "M-4-4l8 8M4-4l-8 8", wait: "M-2.6-4.5v9M2.6-4.5v9",
                      skip: "M-4.5 0h9", run: "",
                      add: "M-5 0h10M0-5v10", del: "M-5 0h10", same: "M-4.5-2.5h9M-4.5 2.5h9",
                      replace: "M-5-3h10l-3-3M5 3H-5l3 3",
                      change: "M-5.5 1.5c1.5-3.5 3.5-3.5 5.5 0s4 3.5 5.5 0", ignore: "M0-5v10M-4.3-2.5l8.6 5M4.3-2.5l-8.6 5" }[st] || "";
        it.badge.querySelector(".badge-glyph").setAttribute("d", glyph);
      }
    });
    this.state = state;
    this.startFlows(state.flows || [], state.visible, hiddenEdges);
  };

  Diagram.prototype.startFlows = function (flows, vis, hiddenEdges) {
    var layer = this.layers.flows, self = this;
    while (layer.firstChild) layer.removeChild(layer.firstChild);
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var now = this.svg.getCurrentTime ? this.svg.getCurrentTime() : 0;
    flows.forEach(function (f, fi) {
      var it = self.items[f.edge];
      if (!it || it.el.classList.contains("is-hidden")) return;
      var dur = f.dur || 1.8, dots = f.dots || 2;
      for (var i = 0; i < dots; i++) {
        var begin = (now + (f.delay || 0) + fi * 0.15 + i * dur / dots).toFixed(2) + "s";
        var c = el("circle", { r: f.kind === "deploy" ? 6 : 5.5, "class": "flow-dot", visibility: "hidden",
                               fill: FLOW_COLORS[f.kind || "request"] }, layer);
        el("set", { attributeName: "visibility", to: "visible", begin: begin }, c);
        var anim = el("animateMotion", { dur: dur + "s", repeatCount: "indefinite", rotate: "auto",
          begin: begin,
          keyPoints: f.reverse ? "1;0" : "0;1", keyTimes: "0;1", calcMode: "linear" }, c);
        var mp = el("mpath", {}, anim);
        mp.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", "#" + self.pathId(f.edge));
        mp.setAttribute("href", "#" + self.pathId(f.edge));
      }
    });
  };

  Diagram.prototype.replay = function () {
    if (this.svg.setCurrentTime) this.svg.setCurrentTime(0);
    if (this.state) this.startFlows(this.state.flows || [], this.state.visible, this.state.hiddenEdges);
    // restart CSS entrance animations
    this.svg.classList.remove("replaying"); void this.svg.getBoundingClientRect(); this.svg.classList.add("replaying");
  };

  Diagram.prototype.setPaused = function (paused) {
    if (paused) this.svg.pauseAnimations(); else this.svg.unpauseAnimations();
    this.svg.classList.toggle("paused", paused);
  };

  AWSL.Diagram = Diagram;

  /* Small screens: keep text readable by drawing the SVG at least minScale of its
     natural size and letting its wrapper scroll sideways. Returns true when zoomed. */
  AWSL.fitSvg = function (svg, sceneW, minScale, allow) {
    var wrap = svg.parentNode, need = Math.round(sceneW * minScale);
    var zoom = allow !== false && need > wrap.clientWidth + 1;
    svg.style.width = zoom ? need + "px" : "";
    svg.style.maxWidth = zoom ? "none" : "";
    svg.style.maxHeight = zoom ? "none" : "";
    wrap.classList.toggle("scroll", zoom);
    return zoom;
  };
  /* Would the SVG need zooming at all on this screen? */
  AWSL.svgTooSmall = function (svg, sceneW, minScale) { return Math.round(sceneW * minScale) > svg.parentNode.clientWidth + 1; };
  /* Scroll a zoomed wrapper so a box (in scene units) is centred. */
  AWSL.panTo = function (svg, sceneW, box) {
    var wrap = svg.parentNode;
    if (!box || !wrap.classList.contains("scroll")) return;
    var k = svg.getBoundingClientRect().width / sceneW;
    var left = box.w * k > wrap.clientWidth - 24 ? box.x * k - 12 : (box.x + box.w / 2) * k - wrap.clientWidth / 2;
    var smooth = !(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    wrap.scrollTo({ left: Math.max(0, left), behavior: smooth ? "smooth" : "auto" });
  };
})();
