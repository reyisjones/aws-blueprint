/* App shell: routing, course menu, lesson layout, progress, theme, search. */
(function () {
  var I = AWSL.icon, T = AWSL.T;
  var view = document.getElementById("view");
  var drawer = document.getElementById("drawer");
  var scrim = document.getElementById("scrim");
  var current = { lessonId: null, step: 0, diagram: null, paused: false };

  var TAGS = { problem: "Problem", concept: "Concept", code: "Code", tryit: "Try it",
               recap: "Recap", trigger: "Trigger", debug: "Debug", run: "Running" };

  /* ---------- storage (wrapped: storage can be unavailable) ---------- */
  function load(key, fallback) {
    try { var v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; }
  }
  function save(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {} }
  var progress = load("awsl.progress", {});   // lessonId -> highest step index reached

  function isDone(id) {
    var l = AWSL.lessons[id];
    return !!l && (progress[id] || 0) >= l.steps.length - 1;
  }

  /* ---------- helpers ---------- */
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function highlight(code, lang) {
    return code.split("\n").map(function (line) {
      var safe = esc(line), comment = "";
      var marker = lang === "bicep" || lang === "kql" ? "//" : "#";
      var idx = -1, q = null;
      for (var i = 0; i < line.length; i++) {
        var ch = line[i];
        if (q) { if (ch === q) q = null; continue; }
        if (ch === '"' || ch === "'") { q = ch; continue; }
        if (line.substr(i, marker.length) === marker && (i === 0 || line[i - 1] === " ") && line.substr(i - 1, 2) !== "${") { idx = i; break; }
      }
      if (idx >= 0) { comment = '<span class="c-com">' + esc(line.slice(idx)) + "</span>"; safe = esc(line.slice(0, idx)); }
      safe = safe.replace(/(&quot;[^&]*?&quot;|'[^']*')/g, '<span class="c-str">$1</span>');
      if (lang === "yaml") safe = safe.replace(/^(\s*(?:-\s+)?)([A-Za-z0-9_.\-]+)(:)(?=\s|$)/, '$1<span class="c-key">$2</span>$3');
      if (lang === "bicep") safe = safe.replace(/^(\s*)(param|var|resource|output|targetScope|module)\b/, '$1<span class="c-kw">$2</span>');
      if (lang === "bash") safe = safe.replace(/^(\s*)(az|bash|git|curl)\b/, '$1<span class="c-kw">$2</span>');
      return safe + comment;
    }).join("\n");
  }

  var toastTimer;
  function toast(msg) {
    var t = document.getElementById("toast");
    t.innerHTML = I("sparkle", 16) + "<span>" + esc(msg) + "</span>";
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("show"); }, 2600);
  }

  /* Masthead wayfinding: where the reader is right now. */
  function setWhere(html) { var w = document.getElementById("where"); if (w) w.innerHTML = html; }

  /* ---------- course menu (contents) ---------- */
  function renderDrawer() {
    var flat = AWSL.flatLessons();
    var total = flat.length, done = flat.filter(function (l) { return isDone(l.id); }).length;
    var html = '<div class="drawer-head"><h2>' + T("Contents") + '</h2><button class="icon-btn small" id="drawerClose" aria-label="' + T("Close contents") + '">' + I("x", 16) + "</button></div>";
    var here = function (p) { return current.page === p ? ' aria-current="page"' : ""; };
    html += '<nav class="drawer-links" aria-label="' + T("Sections") + '"><a href="#/"' + (!current.lessonId && !current.page ? ' aria-current="page"' : "") + ">" + I("book", 16) + T("Course overview") + "</a>" +
      '<a href="#/playground"' + here("playground") + ">" + I("lab", 16) + T("Playground") + "</a>" +
      '<a href="#/practice"' + here("practice") + ">" + I("check", 16) + T("Practice") + "<span class=\"dl-count num\">" + AWSL.practiceSolved() + "/" + AWSL.practice.length + "</span></a>" +
      '<a href="#/cheatsheets"' + here("cheatsheets") + ">" + I("sheet", 16) + T("Cheatsheets") + "</a>" +
      '<a href="#/legal"' + here("legal") + ">" + I("shield", 16) + T("Legal & privacy") + "</a></nav>";
    html += '<div class="tree">';
    AWSL.modules.forEach(function (m) {
      var doneM = m.lessons.filter(function (l) { return isDone(l.id); }).length;
      var open = m.lessons.some(function (l) { return l.id === current.lessonId; }) || (!current.lessonId && m.n === "01");
      html += '<details class="mod"' + (open ? " open" : "") + '><summary><span class="chev">' + I("chevron", 14) +
        '</span><span class="mod-n">' + m.n + '</span><span class="mod-title">' + esc(AWSL.moduleTitle(m)) +
        '</span><span class="mod-count" aria-label="' + T("{n} of {m} done", { n: doneM, m: m.lessons.length }) + '">' + doneM + "/" + m.lessons.length + "</span></summary><ul>";
      m.lessons.forEach(function (l) {
        var ok = !!AWSL.lessons[l.id];
        if (!ok) { html += '<li><span class="soon">' + esc(AWSL.lessonTitle(l.id, l.title)) + "<em>" + T("Planned") + "</em></span></li>"; return; }
        var cur = l.id === current.lessonId;
        html += '<li><a class="' + (cur ? "active" : "") + '" href="#/' + l.id + '/1"' + (cur ? ' aria-current="page"' : "") + ">" +
          '<span class="st ' + (isDone(l.id) ? "st-done" : "") + '" aria-hidden="true">' + (isDone(l.id) ? I("check", 12) : "") + "</span><span>" + esc(AWSL.lessonTitle(l.id, l.title)) + "</span></a></li>";
      });
      html += "</ul></details>";
    });
    html += "</div>";
    html += '<div class="drawer-foot"><div class="row"><span>' + T("Your progress") + '</span><span class="num">' + T("{n} / {m} lessons", { n: done, m: total }) +
      '</span></div><div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="' + total + '" aria-valuenow="' + done + '"><i></i></div></div>';
    drawer.innerHTML = html;
    drawer.querySelector(".bar i").style.width = (total ? 100 * done / total : 0).toFixed(1) + "%";
    document.getElementById("drawerClose").onclick = closeDrawer;
    drawer.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", closeDrawer); });
  }
  function openDrawer() {
    renderDrawer(); document.body.classList.add("drawer-open"); drawer.setAttribute("aria-hidden", "false");
    document.getElementById("menuBtn").setAttribute("aria-expanded", "true");
    drawer.setAttribute("role", "dialog"); drawer.setAttribute("aria-modal", "true"); view.inert = true;
    var cur = drawer.querySelector("a.active") || drawer.querySelector("a"); if (cur) cur.focus();
  }
  function closeDrawer() {
    if (!document.body.classList.contains("drawer-open")) return;
    document.body.classList.remove("drawer-open"); drawer.setAttribute("aria-hidden", "true");
    document.getElementById("menuBtn").setAttribute("aria-expanded", "false");
    view.inert = false; drawer.removeAttribute("aria-modal"); document.getElementById("menuBtn").focus();
  }

  /* ---------- home ---------- */
  function renderHome() {
    current.lessonId = null; current.diagram = null;
    document.title = "AWS Blueprint · " + T("Learn AWS architecture & pipelines");
    setWhere(T("Course overview"));
    var flat = AWSL.flatLessons(), ready = flat.filter(function (l) { return l.ready; });
    var done = flat.filter(function (l) { return isDone(l.id); }).length;
    var next = ready.find(function (l) { return !isDone(l.id); }) || ready[0];
    var html = '<div class="home">' +
      '<section class="cover"><div class="cover-text"><h1>' + T("Learn AWS architecture by watching it build.") + "</h1>" +
      '<p class="lead">' + T("Step through drawings that build themselves: how AWS is organized, how a static website fits together, how CloudFormation and YAML pipelines deploy it on any CI/CD platform, and how to debug those pipelines from a picture.") + "</p>" +
      '<div class="cover-actions">' + (next ? '<a class="btn primary" href="#/' + next.id + '/1">' + (done ? T("Continue:") + " " + esc(AWSL.lessonTitle(next.id, next.title)) : T("Start with lesson 1")) + " " + I("arrowR", 16) + "</a>" : '<p class="note">' + T("The foundation is ready. AWS lessons arrive in the next phase.") + '</p>') +
      (AWSL.lessons["pipeline-run"] ? '<a class="btn" href="#/pipeline-run/1">' + T("Watch a pipeline deploy") + "</a>" : "") +
      '<a class="btn" href="#/playground">' + T("Open the Playground") + '</a><a class="btn" href="#/practice">' + T("Practice") + '</a><a class="btn" href="#/cheatsheets">' + T("Cheatsheets") + "</a></div></div>" +
      '<figure class="cover-figure">' + heroArt() + "<figcaption>" + T("The workload you will build: a private bucket, CDN and deployment pipeline, deployed from Git.") + "</figcaption></figure>" +
      '<dl class="titleblock cover-block"><div><dt>' + T("Modules") + "</dt><dd>" + AWSL.modules.length + "</dd></div><div><dt>" + T("Lessons") + "</dt><dd>" + flat.length +
      "</dd></div><div><dt>" + T("Practice") + "</dt><dd>" + T("{n} exercises", { n: AWSL.practice.length }) + "</dd></div><div><dt>" + T("Your progress") + "</dt><dd>" + T("{n} done", { n: done }) + "</dd></div>" +
      "<div><dt>" + T("Platforms") + "</dt><dd>GitHub · AWS · GitLab</dd></div></dl></section>";
    html += '<section class="contents" aria-labelledby="contentsTitle"><h2 id="contentsTitle">' + T("Contents") + '</h2><div class="contents-grid">';
    AWSL.modules.forEach(function (m) {
      html += '<section class="module"><h3><span class="mod-n">' + m.n + "</span>" + esc(AWSL.moduleTitle(m)) + "</h3><ol>";
      m.lessons.forEach(function (l) {
        var ok = !!AWSL.lessons[l.id];
        html += "<li>" + (ok ? '<a href="#/' + l.id + '/1"><span>' + esc(AWSL.lessonTitle(l.id, l.title)) + '</span><span class="state' + (isDone(l.id) ? " done" : "") + '">' +
                               (isDone(l.id) ? I("check", 13) + T("Done") : T("{n} min", { n: AWSL.lessons[l.id].minutes })) + "</span></a>"
                             : '<span class="soon"><span>' + esc(AWSL.lessonTitle(l.id, l.title)) + '</span><span class="state">' + T("Planned") + "</span></span>") + "</li>";
      });
      html += "</ol></section>";
    });
    html += "</div></section>";
    html += '<section class="howto" aria-labelledby="howTitle"><h2 id="howTitle">' + T("How the course works") + "</h2><dl>" +
      "<div><dt>" + T("The drawing") + "</dt><dd>" + T("Each step adds or highlights parts of the diagram. Moving dots show requests, data and deployments; jobs turn green, red or grey as a pipeline runs.") + "</dd></div>" +
      "<div><dt>" + T("The notes") + "</dt><dd>" + T("One idea per step, with the key takeaway and, where it helps, the real CloudFormation, YAML or CLI code.") + "</dd></div>" +
      "<div><dt>" + T("The controls") + "</dt><dd>" + T("<kbd>←</kbd> <kbd>→</kbd> step, <kbd>R</kbd> replay, <kbd>Space</kbd> pause, <kbd>Ctrl K</kbd> search. Progress is saved in this browser.") + "</dd></div>" +
      "<div><dt>" + T("The Playground") + "</dt><dd>" + T("Paste any GitHub Actions, CodePipeline, buildspec or GitLab CI file to see its job graph, find mistakes and simulate a run.") + ' <a href="#/playground">' + T("Open it") + "</a>.</dd></div>" +
      "<div><dt>" + T("Practice") + "</dt><dd>" + T("{n} broken pipelines to fix. Each goal turns green as your graph comes to match the target.", { n: AWSL.practice.length }) + ' <a href="#/practice">' + T("Start practising") + "</a>.</dd></div>" +
      "</dl></section>";
    html += "<footer class='foot'><p>" + T("Open source, public domain (CC0 1.0): no ownership claimed. Not affiliated with or endorsed by Amazon Web Services, GitHub, GitLab or HashiCorp.") +
      '</p><p><a href="#/legal">' + T("Legal, licences and privacy") + '</a> · <a href="mailto:info@techtaris.net">info@techtaris.net</a></p></footer></div>';
    view.innerHTML = html;
    window.scrollTo(0, 0);
  }


  function heroArt() {
    return '<svg class="hero-art" viewBox="0 0 320 220" aria-hidden="true">' +
      '<rect x="110" y="20" width="200" height="180" rx="6" class="ha-grp"/>' +
      '<text x="124" y="42" class="ha-t">AWS Blueprint</text>' +
      '<rect x="10" y="90" width="70" height="40" rx="4" class="ha-node"/><text x="45" y="115" class="ha-n">git</text>' +
      '<rect x="130" y="60" width="72" height="40" rx="4" class="ha-node"/><text x="166" y="85" class="ha-n">S3</text>' +
      '<rect x="222" y="60" width="72" height="40" rx="4" class="ha-node"/><text x="258" y="85" class="ha-n">CDN</text>' +
      '<rect x="130" y="130" width="72" height="40" rx="4" class="ha-node t"/><text x="166" y="155" class="ha-n">build</text>' +
      '<rect x="222" y="130" width="72" height="40" rx="4" class="ha-node p"/><text x="258" y="155" class="ha-n">verify</text>' +
      '<path id="ha-p" d="M80 110 C105 110 105 80 130 80" class="ha-e"/>' +
      '<path d="M202 80 H222 M166 100 V130 M202 150 H222" class="ha-e"/>' +
      '<circle r="5" class="ha-dot"><animateMotion dur="1.6s" repeatCount="indefinite"><mpath href="#ha-p"/></animateMotion></circle></svg>';
  }

  /* ---------- lesson ---------- */
  function stepState(lesson, idx) {
    var visible = new Set(), status = {}, metrics = {};
    for (var i = 0; i <= idx; i++) {
      var s = lesson.steps[i];
      if (s.show) visible = new Set(s.show);
      (s.add || []).forEach(function (id) { visible.add(id); });
      (s.remove || []).forEach(function (id) { visible.delete(id); });
      if (s.resetStatus) status = {};
      Object.keys(s.status || {}).forEach(function (k) { if (s.status[k] === null) delete status[k]; else status[k] = s.status[k]; });
      Object.keys(s.metrics || {}).forEach(function (k) { metrics[k] = s.metrics[k]; });
    }
    var cur = lesson.steps[idx];
    return { visible: visible, status: status, metrics: metrics, flows: cur.flows || [],
             focus: cur.focus ? new Set(cur.focus) : null, hiddenEdges: new Set(cur.hideEdges || []) };
  }

  function nextLessonOf(id) {
    var flat = AWSL.flatLessons(), i = flat.findIndex(function (l) { return l.id === id; });
    for (var j = i + 1; j < flat.length; j++) if (flat[j].ready) return flat[j];
    return null;
  }

  function buildLesson(lesson) {
    var mod = AWSL.modules.find(function (m) { return m.lessons.some(function (l) { return l.id === lesson.id; }); });
    var pos = mod.lessons.findIndex(function (l) { return l.id === lesson.id; });
    var cols = "ABCDEF".split(""), rows = ["1", "2", "3", "4"];
    setWhere('<a href="#/">' + T("Course") + '</a><span aria-hidden="true">/</span><span class="where-mod">' + mod.n + " " + esc(AWSL.moduleTitle(mod)) + '</span><span aria-hidden="true">/</span><span>' + esc(lesson.title) + "</span>");
    var html = '<div class="lesson"><section class="main-col">' +
      '<header class="titleblock lesson-head"><div class="tb-title"><h1>' + esc(lesson.title) + '</h1><p class="subtitle">' + esc(lesson.subtitle) + "</p></div>" +
      '<dl class="tb-fields"><div><dt>' + T("Module") + "</dt><dd>" + mod.n + " · " + esc(AWSL.moduleTitle(mod)) + "</dd></div>" +
      "<div><dt>" + T("Lesson") + "</dt><dd>" + T("{n} of {m}", { n: pos + 1, m: mod.lessons.length }) + "</dd></div>" +
      "<div><dt>" + T("Time") + "</dt><dd>" + T("{n} min", { n: lesson.minutes }) + "</dd></div>" +
      "<div><dt>" + T("Level") + "</dt><dd>" + esc(T(lesson.level)) + "</dd></div>" +
      '<div class="tb-sheet"><dt>' + T("Sheet") + '</dt><dd id="sheetNo">1 / ' + lesson.steps.length + "</dd></div></dl></header>" +
      '<div class="stage-card"><div class="stage">' +
      '<div class="sheet-ref ref-top" aria-hidden="true">' + cols.map(function (c) { return "<span>" + c + "</span>"; }).join("") + "</div>" +
      '<div class="sheet-ref ref-side" aria-hidden="true">' + rows.map(function (r) { return "<span>" + r + "</span>"; }).join("") + "</div>" +
      '<dl class="metrics readout" id="metrics"></dl>' +
      '<div class="svg-wrap"><svg id="diagram" role="img" aria-label="' + esc(T("{name} diagram", { name: lesson.title })) + '"></svg></div>' +
      '<div class="stage-foot"><div class="legend" aria-label="' + T("Legend") + '">' + (lesson.legend || []).map(function (l) {
        return '<span><i class="lg lg-' + l.kind + '" aria-hidden="true"></i>' + esc(l.label) + "</span>";
      }).join("") + '<span class="pan-note" id="panNote" hidden>' + T("Swipe the drawing sideways to see all of it.") + "</span>" + '</div><div class="controls">' +
      '<button class="icon-btn" id="zoomBtn" hidden></button><button class="icon-btn" id="replayBtn" title="' + T("Replay this step (R)") + '" aria-label="' + T("Replay this step") + '">' + I("replay", 18) +
      '</button><button class="icon-btn" id="pauseBtn" title="' + T("Pause (Space)") + '" aria-label="' + T("Pause animation") + '">' + I("pause", 18) + "</button></div></div></div></div>" +
      '<nav class="stepper" aria-label="' + T("Steps in this lesson") + '"><div class="row"><span class="label">' + T("Steps") + '</span><span class="num" id="stepCount"></span></div><ol id="dots"></ol></nav>' +
      '</section><aside class="side-col" aria-label="' + T("Notes") + '"><div class="explain" id="explain" aria-live="polite"></div>' +
      '<div class="learn"><h3 class="label">' + T("You’ll learn") + '</h3><ul id="learn"></ul></div></aside></div>';
    view.innerHTML = html;
    current.diagram = new AWSL.Diagram(document.getElementById("diagram"), lesson.scene);
    current.paused = false;
    document.getElementById("replayBtn").onclick = replay;
    document.getElementById("pauseBtn").onclick = togglePause;
    document.getElementById("zoomBtn").onclick = function () {
      save("awsl.zoom", load("awsl.zoom", "zoom") === "fit" ? "zoom" : "fit");
      layoutLesson(); panToStep();
    };
    layoutLesson();
    var dots = document.getElementById("dots");
    dots.innerHTML = lesson.steps.map(function (s, i) {
      return '<li><button data-i="' + i + '" aria-label="' + esc(T("Step {n}: {name}", { n: i + 1, name: s.short })) + '"><span>' + (i + 1) + '</span></button><em aria-hidden="true">' + esc(s.short) + "</em></li>";
    }).join("");
    dots.querySelectorAll("button").forEach(function (b) { b.onclick = function () { go(+b.dataset.i); }; });
    window.scrollTo(0, 0);
  }

  /* Phones: draw the lesson diagram at a readable size and pan to what each step is about. */
  var MIN_SCALE = 0.8;
  function layoutLesson() {
    var lesson = AWSL.lessons[current.lessonId], svg = document.getElementById("diagram"), btn = document.getElementById("zoomBtn");
    if (!lesson || !svg || !btn) return;
    var w = lesson.scene.w || 960, small = AWSL.svgTooSmall(svg, w, MIN_SCALE);
    var zoom = AWSL.fitSvg(svg, w, MIN_SCALE, load("awsl.zoom", "zoom") !== "fit");
    btn.hidden = !small;
    btn.innerHTML = I(zoom ? "fit" : "zoomIn", 18);
    btn.setAttribute("aria-pressed", String(zoom));
    btn.setAttribute("aria-label", zoom ? T("Fit the drawing to the screen") : T("Zoom in on the drawing"));
    btn.title = btn.getAttribute("aria-label");
    document.getElementById("panNote").hidden = !zoom;
  }
  function panToStep() {
    var lesson = AWSL.lessons[current.lessonId];
    if (!lesson) return;
    var s = lesson.steps[current.step], ids = s.focus || s.add || [];
    var items = lesson.scene.nodes.concat(lesson.scene.groups || []).filter(function (n) { return ids.indexOf(n.id) >= 0; });
    if (!items.length) return;
    var x1 = Math.min.apply(null, items.map(function (n) { return n.x; })), x2 = Math.max.apply(null, items.map(function (n) { return n.x + (n.w || 180); }));
    AWSL.panTo(document.getElementById("diagram"), lesson.scene.w || 960, { x: x1, w: x2 - x1 });
  }
  var resizeTimer;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () { if (current.lessonId && document.getElementById("diagram")) { layoutLesson(); panToStep(); } }, 150);
  });

  function renderStep(lesson, idx) {
    var s = lesson.steps[idx], st = stepState(lesson, idx);
    current.diagram.apply(st);
    current.step = idx;
    setTimeout(panToStep, 60);
    if (current.paused) togglePause();

    document.getElementById("metrics").innerHTML = (lesson.metrics || []).map(function (m) {
      var v = st.metrics[m.id];
      return '<div class="metric' + (v !== undefined ? " on" : "") + '"><dt>' + esc(m.label) + "</dt><dd>" + esc(v === undefined ? "—" : v) + "</dd></div>";
    }).join("");

    document.getElementById("stepCount").textContent = T("{n} of {m}", { n: idx + 1, m: lesson.steps.length });
    document.getElementById("sheetNo").textContent = (idx + 1) + " / " + lesson.steps.length;
    document.querySelectorAll("#dots button").forEach(function (b, i) { if (i === idx) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current"); });
    document.querySelectorAll("#dots li").forEach(function (li, i) {
      li.classList.toggle("done", i < idx); li.classList.toggle("current", i === idx);
    });

    var next = idx < lesson.steps.length - 1 ? lesson.steps[idx + 1] : null;
    var nl = next ? null : nextLessonOf(lesson.id);
    var nextLabel = next ? T("Next:") + " " + next.short : nl ? T("Next lesson:") + " " + AWSL.lessonTitle(nl.id, nl.title) : T("Back to course");
    var body = (s.body || []).map(function (p) { return "<p>" + p + "</p>"; }).join("");
    var html = '<div class="row step-meta"><span class="num">' + T("Step {n} of {m}", { n: idx + 1, m: lesson.steps.length }) + '</span><span class="tag tag-' + s.tag + '">' + T(TAGS[s.tag] || s.tag) + "</span></div>" +
      "<h2>" + esc(s.title) + '</h2><div class="body">' + body;
    if (s.key) html += '<aside class="key"><span class="key-ic" aria-hidden="true">' + I("sparkle", 16) + '</span><div><div class="label">' + T("Key idea") + '</div><p>' + s.key + "</p></div></aside>";
    if (s.code) html += '<figure class="code"><figcaption class="code-title">' + esc(s.code.title || s.code.lang) + "</figcaption><pre><code>" + highlight(s.code.text, s.code.lang) + "</code></pre></figure>";
    html += '</div><div class="nav"><button class="btn" id="backBtn"' + (idx === 0 ? " disabled" : "") + ">" + I("arrowL", 16) + " " + T("Back") + "</button>" +
      '<button class="btn primary" id="nextBtn"><span>' + esc(nextLabel) + "</span>" + I("arrowR", 16) + "</button></div>" +
      '<p class="hints">' + T("<kbd>←</kbd> <kbd>→</kbd> step · <kbd>R</kbd> replay · <kbd>Space</kbd> pause") + "</p>";
    var ex = document.getElementById("explain");
    ex.innerHTML = html;
    ex.classList.remove("enter"); void ex.offsetWidth; ex.classList.add("enter");
    document.getElementById("backBtn").onclick = function () { go(idx - 1); };
    document.getElementById("nextBtn").onclick = function () {
      if (next) go(idx + 1); else location.hash = nl ? "#/" + nl.id + "/1" : "#/";
    };

    document.getElementById("learn").innerHTML = (lesson.learn || []).map(function (l) {
      var on = idx >= l.step - 1;
      return '<li class="' + (on ? "on" : "") + '"><span class="box" aria-hidden="true">' + (on ? I("check", 12) : "") + "</span>" + esc(l.text) + (on ? '<span class="sr-only"> (' + T("covered") + ")</span>" : "") + "</li>";
    }).join("");

    progress[lesson.id] = Math.max(progress[lesson.id] || 0, idx);
    save("awsl.progress", progress);
    document.title = s.title + " · " + lesson.title + " · AWS Blueprint";
  }

  function go(idx) {
    var lesson = AWSL.lessons[current.lessonId];
    if (!lesson) return;
    idx = Math.max(0, Math.min(lesson.steps.length - 1, idx));
    location.hash = "#/" + lesson.id + "/" + (idx + 1);
  }
  function replay() { if (current.diagram) current.diagram.replay(); }
  function togglePause() {
    if (!current.diagram) return;
    current.paused = !current.paused;
    current.diagram.setPaused(current.paused);
    var b = document.getElementById("pauseBtn");
    if (b) { b.innerHTML = I(current.paused ? "play" : "pause", 18); b.setAttribute("aria-label", current.paused ? T("Resume animation") : T("Pause animation")); }
  }

  /* ---------- router ---------- */
  function route() {
    var parts = location.hash.replace(/^#\/?/, "").split("/");
    var id = parts[0], lesson = AWSL.lessons[id] ? AWSL.L(id) : null;
    if (current.pg) { current.pg.destroy(); current.pg = null; }
    current.page = null;
    var ui = { esc: esc, toast: toast, highlight: highlight };
    if (id === "playground") {
      current.lessonId = null; current.diagram = null; current.page = "playground";
      current.pg = AWSL.renderPlayground(view, ui);
      document.title = T("Playground") + " · AWS Blueprint";
      setWhere('<a href="#/">' + T("Course") + '</a><span aria-hidden="true">/</span><span>' + T("Playground") + "</span>");
      window.scrollTo(0, 0); renderDrawerIfOpen(); return;
    }
    if (id === "practice") {
      current.lessonId = null; current.diagram = null; current.page = "practice";
      current.pg = AWSL.renderPractice(view, ui, parts[1]);
      var pxTitle = current.pg.title;
      document.title = (pxTitle ? pxTitle + " · " : "") + T("Practice") + " · AWS Blueprint";
      setWhere('<a href="#/">' + T("Course") + '</a><span aria-hidden="true">/</span>' + (pxTitle ? '<a href="#/practice">' + T("Practice") + '</a><span aria-hidden="true">/</span><span>' + esc(pxTitle) + "</span>" : "<span>" + T("Practice") + "</span>"));
      renderDrawerIfOpen(); return;
    }
    if (id === "legal") {
      current.lessonId = null; current.diagram = null; current.page = "legal";
      current.pg = AWSL.renderLegal(view, ui);
      document.title = current.pg.title + " · AWS Blueprint";
      setWhere('<a href="#/">' + T("Course") + '</a><span aria-hidden="true">/</span><span>' + esc(current.pg.title) + "</span>");
      renderDrawerIfOpen(); return;
    }
    if (id === "cheatsheets") {
      current.lessonId = null; current.diagram = null; current.page = "cheatsheets";
      current.pg = AWSL.renderCheatsheets(view, ui, parts[1]);
      document.title = current.pg.title + " · " + T("Cheatsheets") + " · AWS Blueprint";
      setWhere('<a href="#/">' + T("Course") + '</a><span aria-hidden="true">/</span><a href="#/cheatsheets">' + T("Cheatsheets") + '</a><span aria-hidden="true">/</span><span>' + esc(current.pg.title) + "</span>");
      renderDrawerIfOpen(); return;
    }
    if (!id || !lesson) { renderHome(); renderDrawerIfOpen(); return; }
    var idx = Math.max(0, Math.min(lesson.steps.length - 1, (parseInt(parts[1], 10) || 1) - 1));
    if (current.lessonId !== id || !current.diagram) { current.lessonId = id; buildLesson(lesson); }
    current.step = idx;
    renderStep(lesson, idx);
    renderDrawerIfOpen();
  }
  function renderDrawerIfOpen() { if (document.body.classList.contains("drawer-open")) renderDrawer(); }

  /* ---------- search ---------- */
  var searchBox = document.getElementById("search");
  var searchInput = document.getElementById("searchInput");
  var results = document.getElementById("searchResults");
  var sel = 0, hits = [];
  function searchIndex() {
    var out = [{ title: T("Playground: see your pipeline as a graph"), where: T("Tools"), href: "#/playground" },
               { title: T("Practice: fix broken pipelines"), where: T("Tools"), href: "#/practice" },
               { title: AWSL.legalText().title, where: "info@techtaris.net", href: "#/legal" }];
    AWSL.cheatsheets.forEach(function (c) { var lc = AWSL.localSheet(c); out.push({ title: lc.title, where: T("Cheatsheet"), href: "#/cheatsheets/" + c.id, text: lc.intro.replace(/<[^>]+>/g, "") }); });
    AWSL.practice.forEach(function (x) { var lx = AWSL.localExercise(x); out.push({ title: lx.title, where: T("Practice") + " · " + T(x.level), href: "#/practice/" + x.id, text: lx.task.replace(/<[^>]+>/g, "") }); });
    (AWSL.pipelineTemplates || []).forEach(function (t) { out.push({ title: T(t.title), where: T("Playground example"), href: "#/playground/" + t.id, text: t.kind }); });
    AWSL.flatLessons().forEach(function (l) {
      var lesson = AWSL.lessons[l.id] ? AWSL.L(l.id) : null, title = AWSL.lessonTitle(l.id, l.title);
      out.push({ title: title, where: l.module.n + ". " + AWSL.moduleTitle(l.module), href: l.ready ? "#/" + l.id + "/1" : null });
      if (lesson) lesson.steps.forEach(function (s, i) {
        out.push({ title: s.title, where: T("{name} · step {n}", { name: title, n: i + 1 }), href: "#/" + l.id + "/" + (i + 1), text: (s.body || []).join(" ").replace(/<[^>]+>/g, "") });
      });
    });
    return out;
  }
  function openSearch() { closeDrawer(); view.inert = true; document.querySelector(".masthead").inert = true; searchBox.hidden = false; searchInput.value = ""; doSearch(); searchInput.focus(); }
  function closeSearch() { searchBox.hidden = true; view.inert = false; document.querySelector(".masthead").inert = false; document.getElementById("searchBtn").focus(); }
  function doSearch() {
    var q = searchInput.value.trim().toLowerCase();
    var all = searchIndex();
    hits = (q ? all.filter(function (h) { return (h.title + " " + h.where + " " + (h.text || "")).toLowerCase().indexOf(q) >= 0; }) : all.filter(function (h) { return !h.text; })).slice(0, 12);
    sel = 0; drawHits();
  }
  function drawHits() {
    results.innerHTML = hits.length ? hits.map(function (h, i) {
      return '<li class="' + (i === sel ? "sel " : "") + (h.href ? "" : "soon") + '" data-i="' + i + '">' + I(h.href ? (h.text ? "steps" : "doc") : "lock", 15) +
        "<div><b>" + esc(h.title) + "</b><span>" + esc(h.where) + (h.href ? "" : " · " + T("coming soon")) + "</span></div></li>";
    }).join("") : '<li class="empty">' + T("Nothing matches.") + "</li>";
    results.querySelectorAll("li[data-i]").forEach(function (li) { li.onclick = function () { pick(+li.dataset.i); }; });
  }
  function pick(i) { var h = hits[i]; if (!h) return; if (!h.href) { toast(T("That lesson is coming soon.")); return; } closeSearch(); location.hash = h.href; }
  searchInput.addEventListener("input", doSearch);
  searchInput.addEventListener("keydown", function (e) {
    if (e.key === "ArrowDown") { sel = Math.min(hits.length - 1, sel + 1); drawHits(); e.preventDefault(); }
    else if (e.key === "ArrowUp") { sel = Math.max(0, sel - 1); drawHits(); e.preventDefault(); }
    else if (e.key === "Enter") pick(sel);
    else if (e.key === "Escape") closeSearch();
  });
  searchBox.addEventListener("click", function (e) { if (e.target === searchBox) closeSearch(); });

  /* ---------- theme ---------- */
  function setTheme(t, remember) {
    document.documentElement.dataset.theme = t;
    document.getElementById("themeBtn").innerHTML = I(t === "dark" ? "sun" : "moon", 18);
    if (remember) save("awsl.theme", t);   // only a choice the reader made is stored
  }

  /* ---------- wiring ---------- */
  function staticText() {
    document.getElementById("menuBtn").innerHTML = I("menu", 18) + "<span>" + T("Contents") + "</span>";
    document.getElementById("menuBtn").setAttribute("aria-label", T("Open contents"));
    document.getElementById("skipLink").textContent = T("Skip to content");
    document.querySelector(".brand").setAttribute("aria-label", T("AWS Blueprint, course overview"));
    document.getElementById("where").setAttribute("aria-label", T("You are here"));
    var sb = document.getElementById("searchBtn");
    sb.setAttribute("aria-label", T("Search the course (Ctrl K)")); sb.querySelector("span").textContent = T("Search");
    document.getElementById("themeBtn").setAttribute("aria-label", T("Switch theme"));
    document.getElementById("drawer").setAttribute("aria-label", T("Course"));
    document.querySelector(".search-panel").setAttribute("aria-label", T("Search"));
    document.querySelector('label[for="searchInput"]').textContent = T("Search lessons, steps and examples");
    searchInput.placeholder = T("Search lessons, steps, examples…");
    document.querySelector(".search-panel .hints").innerHTML = T("<kbd>↑</kbd> <kbd>↓</kbd> move · <kbd>Enter</kbd> open · <kbd>Esc</kbd> close");
    var lb = document.getElementById("langBtn");
    lb.textContent = AWSL.lang === "es" ? "EN" : "ES";
    lb.setAttribute("aria-label", AWSL.lang === "es" ? "View in English" : "Ver en español");
    lb.setAttribute("lang", AWSL.lang === "es" ? "en" : "es");
    lb.title = lb.getAttribute("aria-label");
    document.documentElement.lang = AWSL.lang;
    document.querySelector('meta[name="description"]').setAttribute("content", T("An interactive course: AWS architecture, Infrastructure as Code with CloudFormation, and YAML CI/CD pipelines, explained with step-through animated diagrams."));
  }
  staticText();
  document.getElementById("langBtn").onclick = function () {
    AWSL.setLang(AWSL.lang === "es" ? "en" : "es");
    staticText();
    current.lessonId = null; current.diagram = null;
    route(); renderDrawerIfOpen();
    toast(AWSL.lang === "es" ? "Ahora en español." : "Now in English.");
  };
  document.getElementById("menuBtn").onclick = function () { document.body.classList.contains("drawer-open") ? closeDrawer() : openDrawer(); };
  scrim.onclick = closeDrawer;
  document.getElementById("searchBtn").onclick = openSearch;
  document.getElementById("themeBtn").onclick = function () { setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark", true); };
  setTheme(load("awsl.theme", window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));

  document.addEventListener("keydown", function (e) {
    if (e.key === "Tab") {
      var modal = !searchBox.hidden ? searchBox : document.body.classList.contains("drawer-open") ? drawer : null;
      if (modal) {
        var focusable = Array.from(modal.querySelectorAll('a[href], button:not([disabled]), input, textarea, select')).filter(function (el) { return el.getClientRects().length; });
        var first = focusable[0], last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); searchBox.hidden ? openSearch() : closeSearch(); return; }
    if (!searchBox.hidden) { if (e.key === "Escape") closeSearch(); return; }
    if (e.key === "Escape") { if (document.body.classList.contains("drawer-open")) { closeDrawer(); document.getElementById("menuBtn").focus(); } return; }
    if (!current.lessonId || /input|textarea/i.test(e.target.tagName)) return;
    if (e.key === " " && e.target.closest("button, a, select")) return;
    if (e.key === "ArrowRight") go(current.step + 1);
    else if (e.key === "ArrowLeft") go(current.step - 1);
    else if (e.key === "r" || e.key === "R") replay();
    else if (e.key === " ") { e.preventDefault(); togglePause(); }
  });

  document.getElementById("skipLink").addEventListener("click", function (e) { e.preventDefault(); view.focus(); });
  window.addEventListener("hashchange", route);
  route();
})();
