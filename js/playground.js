/* Playground: live YAML -> pipeline graph, problem list and run simulator. */
window.AWSL = window.AWSL || {};

AWSL.renderPlayground = function (view, ui) {
  var I = AWSL.icon, esc = ui.esc, T = AWSL.T;
  var PLATFORM = { github: "GitHub Actions", azdo: "Azure DevOps", gitlab: "GitLab CI", codepipeline: "AWS CodePipeline", buildspec: "AWS CodeBuild" };
  var tpls = AWSL.pipelineTemplates;

  var opt = function (kind) {
    return tpls.filter(function (t) { return t.kind === kind; }).map(function (t) {
      return '<option value="' + t.id + '">' + esc(T(t.title)) + "</option>";
    }).join("");
  };
  view.innerHTML =
    '<div class="pg">' +
    '<header class="pg-head"><div><h1>' + T("Playground") + "</h1>" +
    '<p class="lead">' + T("See your pipeline as a graph. Paste a GitHub Actions, CodePipeline, buildspec or GitLab CI file: the graph redraws as you type, mistakes are marked in red, and <b>Run</b> simulates the whole pipeline.") +
    '</p><p class="note pg-privacy">' + I("lock", 14) + " " + T("Everything runs in your browser and nothing is uploaded, but the text is saved on this device. Don't paste real secrets.") + "</p></div>" +
    '<label class="tpl"><span class="label">' + T("Load an example") + '</span><select id="tplSel"><option value="">' + T("Choose…") + "</option>" +
    '<optgroup label="' + T("Samples") + '">' + opt("sample") + '</optgroup><optgroup label="' + T("Find the bug") + '">' + opt("bug") + "</optgroup></select></label></header>" +
    '<div class="pg-grid">' +
    '<section class="card pg-editor"><div class="row ed-head"><span class="label">' + I("doc", 14) + ' pipeline.yml</span><span class="platform-name" id="pgPlatform"></span></div>' +
    '<div class="ed"><pre class="ed-gutter" id="gutter" aria-hidden="true"></pre><textarea id="code" spellcheck="false" autocapitalize="off" autocomplete="off" wrap="off" aria-label="' + T("Pipeline YAML") + '"></textarea></div>' +
    '<div class="problems"><div class="row"><span class="label">' + T("Problems") + "</span>" + '<span id="probCount"></span></div><ul id="problems" aria-live="polite"></ul></div></section>' +
    '<section class="card pg-graph"><div class="row graph-head"><span class="label">' + I("pipeline", 14) + " " + T("Job graph") + "</span>" +
    '<div class="run-controls"><label class="muted">' + T("Make a job fail") + ' <select id="failSel"><option value="">' + T("none") + "</option></select></label>" +
    '<button class="btn" id="resetBtn">' + I("replay", 16) + " " + T("Reset") + '</button><button class="btn primary" id="runBtn">' + I("play", 16) + " " + T("Run") + "</button></div></div>" +
    '<div class="stage"><div class="svg-wrap"><svg id="pgDiagram" role="img" aria-label="' + T("Pipeline job graph") + '"></svg><div class="pg-empty" id="pgEmpty" hidden></div></div>' +
    '<div class="stage-foot"><div class="legend"><span><i class="lg lg-run"></i>' + T("running") + '</span><span><i class="lg lg-ok"></i>' + T("passed") + '</span><span><i class="lg lg-fail"></i>' + T("failed") + "</span>" +
    '<span><i class="lg lg-wait"></i>' + T("waiting / skipped") + '</span><span><i class="lg lg-request"></i>' + T("approval needed") + '</span></div><span class="run-status" id="runStatus" role="status">' + T("Ready") + "</span></div></div>" +
    '<div class="gate-bar" id="gateBar" hidden><span>' + I("flag", 18) + " " + T("{job} is waiting for approval.", { job: '<b id="gateJob"></b>' }) + "</span>" +
    '<span><button class="btn" id="rejectBtn">' + T("Reject") + '</button><button class="btn primary" id="approveBtn">' + I("check", 16) + " " + T("Approve") + "</button></span></div>" +
    '<div class="runlog"><div class="row"><span class="label">' + T("Run log") + '</span><span class="note">' + T("Simulation: conditions are treated as true. GitHub environments are shown as gates; configure real reviewers in GitHub. Buildspec retry/continue and service lifecycle rules are simplified.") + '</span></div><ol id="runlog"><li class="muted">' + T("Press Run to simulate the pipeline.") + "</li></ol></div>" +
    "</section></div></div>";

  var code = document.getElementById("code"), gutter = document.getElementById("gutter");
  var svg = document.getElementById("pgDiagram"), empty = document.getElementById("pgEmpty");
  var diagram = null, graph = null, scene = null, run = null, timer = null, debounce = null;

  function load(key, fb) { try { var v = localStorage.getItem(key); return v === null ? fb : v; } catch (e) { return fb; } }
  function save(key, v) { try { localStorage.setItem(key, v); } catch (e) {} }

  /* ---------- editor ---------- */
  function drawGutter() {
    var n = code.value.split("\n").length, bad = {}, warn = {};
    (graph ? graph.issues : []).forEach(function (i) { if (i.line) (i.level === "error" ? bad : warn)[i.line] = true; });
    var s = "";
    for (var i = 1; i <= n; i++) s += '<span class="' + (bad[i] ? "g-err" : warn[i] ? "g-warn" : "") + '">' + i + "</span>\n";
    gutter.innerHTML = s;
    gutter.scrollTop = code.scrollTop;
  }
  code.addEventListener("scroll", function () { gutter.scrollTop = code.scrollTop; });
  code.addEventListener("keydown", function (e) {
    if (e.key === "Tab") {   // YAML forbids tabs: insert two spaces instead
      e.preventDefault();
      var a = code.selectionStart, b = code.selectionEnd;
      code.value = code.value.slice(0, a) + "  " + code.value.slice(b);
      code.selectionStart = code.selectionEnd = a + 2;
      onChange();
    }
  });
  code.addEventListener("input", onChange);
  function onChange() { drawGutter(); clearTimeout(debounce); debounce = setTimeout(function () { save("awsl.playground", code.value); analyse(); }, 250); }
  function gotoLine(line) {
    var lines = code.value.split("\n"), pos = 0;
    for (var i = 0; i < line - 1 && i < lines.length; i++) pos += lines[i].length + 1;
    code.focus();
    code.setSelectionRange(pos, pos + (lines[line - 1] || "").length);
    var lh = parseFloat(getComputedStyle(code).lineHeight) || 20;
    code.scrollTop = Math.max(0, (line - 4) * lh);
  }

  /* ---------- analyse ---------- */
  function analyse() {
    graph = AWSL.parsePipeline(code.value);
    drawGutter();
    document.getElementById("pgPlatform").textContent = graph.platform ? PLATFORM[graph.platform] : "";
    var errs = graph.issues.filter(function (i) { return i.level === "error"; }).length, warns = graph.issues.length - errs;
    document.getElementById("probCount").innerHTML = graph.issues.length
      ? '<span class="p-err">' + T(errs === 1 ? "{n} error" : "{n} errors", { n: errs }) + '</span> · <span class="p-warn">' + T(warns === 1 ? "{n} warning" : "{n} warnings", { n: warns }) + "</span>"
      : '<span class="p-ok">' + I("check", 13) + " " + T("no problems") + "</span>";
    var list = document.getElementById("problems");
    list.innerHTML = graph.issues.length ? graph.issues.map(function (i, k) {
      return '<li class="p-' + (i.level === "error" ? "err" : "warn") + '" tabindex="0" role="button" data-k="' + k + '">' + I(i.level === "error" ? "x" : "flag", 14) +
        '<span class="mono ln">' + (i.line ? "L" + i.line : "") + "</span><span>" + esc(i.msg) + "</span></li>";
    }).join("") : '<li class="p-none muted">' + T("The graph matches the file. Try a “Find the bug” example.") + "</li>";
    list.querySelectorAll("li[data-k]").forEach(function (li) {
      li.onclick = function () { var i = graph.issues[+li.dataset.k]; if (i.line) gotoLine(i.line); };
    });
    list.onkeydown = function (e) { if (e.target.matches("li[data-k]") && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); e.target.click(); } };
    var fs = document.getElementById("failSel"), keep = fs.value;
    fs.innerHTML = '<option value="">' + T("none") + "</option>" + graph.jobs.map(function (j) { return '<option value="' + esc(j.id) + '">' + esc(j.id) + "</option>"; }).join("");
    if (graph.jobs.some(function (j) { return j.id === keep; })) fs.value = keep;

    stopRun(true);
    if (!graph.jobs.length) {
      diagram = null; svg.innerHTML = ""; svg.style.display = "none"; empty.hidden = false;
      empty.innerHTML = I("pipeline", 28) + "<p>" + T(code.value.trim() ? "Fix the problems on the left to see the graph." : "Paste a pipeline or load an example.") + "</p>";
      return;
    }
    svg.style.display = ""; empty.hidden = true;
    scene = AWSL.layoutPipeline(graph);
    diagram = new AWSL.Diagram(svg, scene);
    fitGraph();
    paint({});
  }

  /* Keep text readable: big graphs keep a minimum scale and scroll sideways. */
  function fitGraph() {
    if (!scene) return;
    AWSL.fitSvg(svg, scene.w, 0.72);
  }
  window.addEventListener("resize", fitGraph);

  function allVisible() {
    var v = new Set();
    scene.nodes.forEach(function (n) { v.add(n.id); });
    scene.groups.forEach(function (g) { v.add(g.id); });
    return v;
  }
  function paint(status, flows) {
    if (!diagram) return;
    diagram.apply({ visible: allVisible(), focus: null, status: status, flows: flows || [] });
  }

  /* ---------- run simulator ---------- */
  var runBtn = document.getElementById("runBtn"), gateBar = document.getElementById("gateBar");
  function log(msg, cls) {
    var ol = document.getElementById("runlog");
    if (run && run.firstLog) { ol.innerHTML = ""; run.firstLog = false; }
    var t = run ? Math.floor((Date.now() - run.t0) / 1000) : 0;
    var li = document.createElement("li");
    li.className = cls || "";
    li.innerHTML = '<span class="mono t">00:' + (t < 10 ? "0" : "") + t + "</span><span>" + msg + "</span>";
    ol.appendChild(li);
    ol.scrollTop = ol.scrollHeight;
  }
  function setStatus(text, cls) { var s = document.getElementById("runStatus"); s.textContent = text; s.className = "run-status " + (cls || ""); }

  function startRun() {
    if (!graph || !graph.jobs.length) { ui.toast(T("Nothing to run yet.")); return; }
    stopRun(true);
    run = { t0: Date.now(), status: Object.create(null), end: Object.create(null), approved: Object.create(null), rejected: Object.create(null), gate: null, firstLog: true, fail: document.getElementById("failSel").value };
    log(T("Run started on {platform} with {n} jobs.", { platform: PLATFORM[graph.platform] || "pipeline", n: graph.jobs.length }));
    graph.jobs.forEach(function (j) { run.status[j.id] = "wait"; });
    runBtn.disabled = true;
    timer = setInterval(tick, 250);
    tick();
  }
  function stopRun(silent) {
    clearInterval(timer); timer = null;
    gateBar.hidden = true;
    runBtn.disabled = false;
    if (silent) {
      run = null; setStatus(T("Ready"));
      document.getElementById("runlog").innerHTML = '<li class="muted">' + T("Press Run to simulate the pipeline.") + "</li>";
      paint({});
    }
  }
  function tick() {
    var now = Date.now(), byId = Object.create(null), changed = false;
    graph.jobs.forEach(function (j) { byId[j.id] = j; });
    // finish running jobs
    graph.jobs.forEach(function (j) {
      if (run.status[j.id] === "run" && now >= run.end[j.id]) {
        var failed = run.fail === j.id;
        run.status[j.id] = failed ? "fail" : "ok"; changed = true;
        log(T(failed ? "{job} failed. Check this job's log first." : "{job} passed.", { job: "<b>" + esc(j.id) + "</b>" }), failed ? "l-fail" : "l-ok");
      }
    });
    // start, skip or hold waiting jobs
    graph.jobs.forEach(function (j) {
      if (run.status[j.id] !== "wait" || run.started && run.started[j.id]) return;
      var missing = j.needs.filter(function (n) { return !byId[n]; });
      if (missing.length) { run.status[j.id] = "skip"; run.started = run.started || {}; run.started[j.id] = true; changed = true;
        log(T("{job} skipped: it needs “{need}”, which doesn't exist.", { job: "<b>" + esc(j.id) + "</b>", need: esc(missing[0]) }), "l-skip"); return; }
      var bad = j.needs.filter(function (n) { return run.status[n] === "fail" || run.status[n] === "skip"; });
      if (bad.length && !j.always) { run.status[j.id] = "skip"; run.started = run.started || {}; run.started[j.id] = true; changed = true;
        log(T("{job} skipped because {need} did not pass.", { job: "<b>" + esc(j.id) + "</b>", need: "<b>" + esc(bad[0]) + "</b>" }), "l-skip"); return; }
      if (!j.needs.every(function (n) { return run.status[n] === "ok" || (j.always && ["fail","skip"].indexOf(run.status[n]) >= 0); })) return;
      if (j.gate && !run.approved[j.id]) {
        if (run.rejected[j.id]) return;
        if (run.gate !== j.id && !run.gate) { run.gate = j.id; showGate(j); log(T("{job} is waiting for approval ({gate}).", { job: "<b>" + esc(j.id) + "</b>", gate: esc(j.gateLabel) }), "l-gate"); changed = true; }
        return;
      }
      run.started = run.started || {}; run.started[j.id] = true;
      run.status[j.id] = "run"; run.end[j.id] = now + 1300 + Math.random() * 1300; changed = true;
      log(j.needs.length ? T("{job} started after {needs}.", { job: "<b>" + esc(j.id) + "</b>", needs: j.needs.map(esc).join(", ") }) : T("{job} started.", { job: "<b>" + esc(j.id) + "</b>" }));
    });
    var running = graph.jobs.filter(function (j) { return run.status[j.id] === "run"; });
    var flows = [];
    running.forEach(function (j) { j.needs.forEach(function (n) { flows.push({ edge: n + "->" + j.id, kind: "deploy", dur: 1.2 }); }); });
    var gateStatus = {};
    Object.keys(run.status).forEach(function (k) { gateStatus[k] = run.status[k]; });
    if (changed) paint(gateStatus, flows);
    var ok = graph.jobs.filter(function (j) { return run.status[j.id] === "ok"; }).length;
    if (run.gate) { setStatus(T("Waiting for approval · {n}/{m} passed", { n: ok, m: graph.jobs.length }), "st-wait"); return; }
    if (running.length) { setStatus(T("Running · {n}/{m} passed", { n: ok, m: graph.jobs.length }), "st-run"); return; }
    // nothing running and no gate: is anything still able to start?
    var startable = graph.jobs.some(function (j) {
      return run.status[j.id] === "wait" && !(run.started && run.started[j.id]) && !j.gate && j.needs.every(function (n) { return run.status[n] === "ok"; });
    });
    if (startable) return;
    finish(ok);
  }
  function finish(ok) {
    clearInterval(timer); timer = null; runBtn.disabled = false;
    var stuck = graph.jobs.filter(function (j) { return run.status[j.id] === "wait"; });
    var failed = graph.jobs.filter(function (j) { return run.status[j.id] === "fail"; });
    stuck.forEach(function (j) { log(T("{job} never started: its jobs wait for each other (cycle) or were never approved.", { job: "<b>" + esc(j.id) + "</b>" }), "l-fail"); });
    if (failed.length || stuck.length) {
      setStatus(T("Failed · {n}/{m} passed", { n: ok, m: graph.jobs.length }), "st-fail");
      log(failed.length ? T("Run failed. Start debugging at {job}, the first red job.", { job: "<b>" + esc(failed[0].id) + "</b>" }) : T("Run stopped: some jobs could never start."), "l-fail");
    } else if (graph.jobs.some(function (j) { return run.status[j.id] === "skip"; })) {
      setStatus(T("Finished with skipped jobs"), "st-wait"); log(T("Run finished, but some jobs were skipped."), "l-skip");
    } else { setStatus(T("Succeeded · {n}/{m} passed", { n: ok, m: graph.jobs.length }), "st-ok"); log(T("Run succeeded. Every job passed."), "l-ok"); }
  }
  function showGate(j) { document.getElementById("gateJob").textContent = j.id; gateBar.hidden = false; }
  document.getElementById("approveBtn").onclick = function () {
    if (!run || !run.gate) return;
    var id = run.gate; run.approved[id] = true; run.gate = null; gateBar.hidden = true;
    log(T("{job} approved by a reviewer.", { job: "<b>" + esc(id) + "</b>" }), "l-ok"); tick();
  };
  document.getElementById("rejectBtn").onclick = function () {
    if (!run || !run.gate) return;
    var id = run.gate; run.rejected[id] = true; run.gate = null; gateBar.hidden = true;
    run.status[id] = "fail"; run.started = run.started || {}; run.started[id] = true;
    log(T("{job} was rejected, so it fails.", { job: "<b>" + esc(id) + "</b>" }), "l-fail"); paint(run.status, []); tick();
  };
  runBtn.onclick = startRun;
  document.getElementById("resetBtn").onclick = function () { stopRun(true); };
  document.getElementById("failSel").onchange = function () { if (!timer) stopRun(true); };

  document.getElementById("tplSel").onchange = function () {
    var t = tpls.find(function (x) { return x.id === this.value; }, this);
    if (!t) return;
    code.value = t.text; code.scrollTop = 0; onChange(); analyse();
    if (t.kind === "bug") ui.toast(T("Look at the graph and the Problems list to find the bug."));
  };

  var startId = (location.hash.split("/")[2] || "");
  var start = tpls.find(function (t) { return t.id === startId; });
  code.value = start ? start.text : load("awsl.playground", (tpls[0] ? tpls[0].text : ""));
  if (start) document.getElementById("tplSel").value = start.id;
  drawGutter(); analyse();

  return { destroy: function () { clearInterval(timer); clearTimeout(debounce); window.removeEventListener("resize", fitGraph); } };
};
