/* Practice: "fix the graph" exercises. Edit the YAML until every goal is met;
   the graph and the goal list update as you type. */
window.AWSL = window.AWSL || {};

(function () {
  var PLATFORM = { github: "GitHub Actions", azdo: "Azure DevOps", gitlab: "GitLab CI", codepipeline: "AWS CodePipeline", jenkins: "Jenkins" };
  var FILE = { github: ".github/workflows/ci.yml", azdo: "azure-pipelines.yml", gitlab: ".gitlab-ci.yml", codepipeline: "pipeline.json" };

  function loadState() { try { return JSON.parse(localStorage.getItem("awsl.practice")) || { solved: {}, drafts: {} }; } catch (e) { return { solved: {}, drafts: {} }; } }
  function saveState(s) { try { localStorage.setItem("awsl.practice", JSON.stringify(s)); } catch (e) {} }
  AWSL.practiceSolved = function () { var s = loadState(); return AWSL.practice.filter(function (x) { return s.solved[x.id]; }).length; };

  /* ---------- index ---------- */
  function renderIndex(view, ui) {
    var I = AWSL.icon, esc = ui.esc, T = AWSL.T, st = loadState(), done = AWSL.practiceSolved();

    if (!AWSL.practice.length) {
      view.innerHTML = '<section class="home"><header class="titleblock"><h1>' + T("Practice") + '</h1><p class="lead">' + T("AWS exercises arrive in Phase 4.") + '</p><a class="btn" href="#/">' + T("Back to course") + '</a></header></section>';
      return { destroy: function () {}, title: T("Practice") };
    }
    var next = AWSL.localExercise(AWSL.practice.find(function (x) { return !st.solved[x.id]; }) || AWSL.practice[0]);
    var html = '<div class="px">' +
      '<header class="pg-head"><div><h1>' + T("Practice") + "</h1>" +
      '<p class="lead">' + T("Fix pipeline graphs and troubleshoot Jenkins scenarios. Edit the graph exercises or choose a Jenkins fix and read the feedback. All checks run locally in your browser.") + "</p></div>" +
      '<a class="btn primary" href="#/practice/' + next.id + '">' + (done ? T("Continue:") + " " + esc(next.title) : T("Start exercise 1")) + " " + I("arrowR", 16) + "</a></header>" +
      '<dl class="titleblock px-block"><div><dt>' + T("Exercises") + "</dt><dd>" + AWSL.practice.length + "</dd></div><div><dt>" + T("Solved") + "</dt><dd>" + done + "</dd></div>" +
      "<div><dt>" + T("Platforms") + "</dt><dd>GitHub · CodePipeline · GitLab · Jenkins</dd></div><div><dt>" + T("Skills") + "</dt><dd>" + T("Dependencies, approvals, agents and failure handling") + "</dd></div></dl>" +
      '<ol class="px-list">';
    AWSL.practice.forEach(function (x0, i) {
      var x = AWSL.localExercise(x0), ok = !!st.solved[x.id];
      html += '<li><a href="#/practice/' + x.id + '"><span class="px-n num">' + (i < 9 ? "0" : "") + (i + 1) + "</span>" +
        '<span class="px-main"><span class="px-title">' + esc(x.title) + '</span><span class="px-task">' + x.task + "</span></span>" +
        '<span class="px-meta"><span>' + PLATFORM[x.platform] + "</span><span>" + T(x.level) + "</span></span>" +
        '<span class="px-state' + (ok ? " done" : "") + '">' + (ok ? I("check", 13) + T("Solved") : T("Not solved")) + "</span></a></li>";
    });
    html += "</ol>" +
      '<p class="muted px-note">' + T("Want a free-form editor instead? The <a href=\"#/playground\">Playground</a> draws any pipeline and simulates a run.") + "</p></div>";
    view.innerHTML = html;
    window.scrollTo(0, 0);
    return { destroy: function () {}, title: null };
  }

  /* ---------- exercise ---------- */
  function renderDecision(view, ui, x0) {
    var T = AWSL.T, esc = ui.esc, x = AWSL.localExercise(x0), idx = AWSL.practice.indexOf(x0);
    var next = AWSL.practice[idx + 1], lesson = AWSL.L(x.lesson), scene = lesson.scene;
    view.innerHTML = '<div class="px"><header class="titleblock"><h1>' + esc(x.title) + '</h1><p class="lead">' + x.task + '</p><p>Jenkins · ' + T(x.level) + '</p></header>' +
      '<div class="pg-grid jenkins-grid"><section class="card jenkins-question"><h2>' + T("Choose the fix") + '</h2><p>' + T("These scenarios check your decision; they do not execute or validate arbitrary Jenkinsfiles.") + '</p><div class="code"><div class="code-title">Jenkins / AWS</div><pre>' + ui.highlight(x.start, 'groovy') + '</pre></div>' +
      '<form id="jenkinsAnswer"><fieldset><legend>' + T("Which change addresses the cause?") + '</legend>' + x.choices.map(function (c, i) { return '<label class="jenkins-choice"><input type="radio" name="fix" value="' + i + '" required> <span>' + esc(c.label) + '</span></label>'; }).join('') +
      '</fieldset><button class="btn primary" type="submit">' + T("Check answer") + '</button></form><p id="jenkinsFeedback" role="status" aria-live="polite"></p><div id="pxDone" class="px-done" hidden></div>' +
      '<details><summary>' + T("Hint") + '</summary><p>' + x.hint + '</p></details><div id="jenkinsFix" class="code" hidden></div></section>' +
      '<section class="card jenkins-question"><h2>' + T("Trace the affected components") + '</h2><div class="svg-wrap"><svg id="jenkinsDiagram" role="img" aria-label="' + esc(lesson.title) + '"></svg></div><p><a href="#/' + x.lesson + '/1">' + T("Review the lesson") + '</a></p></section></div>' +
      '<div class="px-actions"><button id="jenkinsReset" class="btn">' + T("Start over") + '</button><a class="btn" href="#/practice">' + T("All exercises") + '</a>' +
      (next ? '<a class="btn primary" href="#/practice/' + next.id + '">' + T("Next:") + ' ' + esc(AWSL.localExercise(next).title) + '</a>' : '') + '</div></div>';
    var svg = document.getElementById('jenkinsDiagram'), diagram = new AWSL.Diagram(svg, scene);
    function fit() { AWSL.fitSvg(svg, scene.w, 0.6); }
    function draw(solved) { var status = {}; x.focus.forEach(function (id) { status[id] = solved ? 'ok' : 'wait'; }); diagram.apply({visible:new Set(scene.nodes.map(function (n) { return n.id; })),focus:new Set(x.focus),status:status,flows:[]}); fit(); }
    function showAnswer(choice) {
      var done = document.getElementById('pxDone'), fix = document.getElementById('jenkinsFix');
      document.getElementById('jenkinsFeedback').textContent = (choice.correct ? T("Correct.") : T("Try again.")) + ' ' + choice.feedback;
      done.hidden = !choice.correct; done.textContent = T("Solved");
      fix.hidden = !choice.correct; fix.innerHTML = choice.correct ? '<div class="code-title">' + T("Solution") + '</div><pre>' + ui.highlight(choice.code, 'groovy') + '</pre>' : '';
      draw(choice.correct);
      if (choice.correct) { var s = loadState(); s.solved[x.id] = true; saveState(s); }
    }
    document.getElementById('jenkinsAnswer').onsubmit = function (e) { e.preventDefault(); var chosen = view.querySelector('input[name="fix"]:checked'); if (chosen) showAnswer(x.choices[Number(chosen.value)]); };
    document.getElementById('jenkinsReset').onclick = function () {
      var s = loadState(); delete s.solved[x.id]; saveState(s);
      document.getElementById('jenkinsAnswer').reset(); document.getElementById('jenkinsFeedback').textContent = '';
      document.getElementById('pxDone').hidden = true; document.getElementById('jenkinsFix').hidden = true; draw(false);
    };
    window.addEventListener('resize', fit); draw(false);
    if (loadState().solved[x.id]) { var i = x.choices.findIndex(function (c) { return c.correct; }); view.querySelector('input[value="' + i + '"]').checked = true; showAnswer(x.choices[i]); }
    window.scrollTo(0, 0);
    return {destroy:function () { window.removeEventListener('resize', fit); },title:x.title};
  }

  function renderExercise(view, ui, x0) {
    var I = AWSL.icon, esc = ui.esc, T = AWSL.T, st = loadState(), x = AWSL.localExercise(x0);
    var idx = AWSL.practice.indexOf(x0), nextX = AWSL.practice[idx + 1] && AWSL.localExercise(AWSL.practice[idx + 1]);
    view.innerHTML =
      '<div class="px">' +
      '<header class="titleblock lesson-head px-head"><div class="tb-title"><h1>' + esc(x.title) + '</h1><p class="subtitle">' + x.task + "</p></div>" +
      '<dl class="tb-fields"><div><dt>' + T("Practice") + "</dt><dd>" + T("{n} of {m}", { n: idx + 1, m: AWSL.practice.length }) + "</dd></div><div><dt>" + T("Platform") + "</dt><dd>" + PLATFORM[x.platform] +
      "</dd></div><div><dt>" + T("Level") + "</dt><dd>" + T(x.level) + '</dd></div><div class="tb-sheet"><dt>' + T("Goals") + '</dt><dd id="goalCount">0 / ' + x.goals.length + "</dd></div></dl></header>" +
      '<div class="pg-grid px-grid">' +
      '<section class="card pg-editor"><div class="row ed-head"><span class="label">' + I("doc", 14) + " " + FILE[x.platform] + "</span>" +
      '<button class="btn small" id="pxReset">' + I("replay", 14) + " " + T("Start over") + "</button></div>" +
      '<div class="ed px-ed"><pre class="ed-gutter" id="pxGutter" aria-hidden="true"></pre><textarea id="pxCode" spellcheck="false" autocapitalize="off" autocomplete="off" wrap="off" aria-label="' + T("Pipeline YAML to fix") + '"></textarea></div>' +
      '<div class="problems"><div class="row"><span class="label">' + T("Problems") + "</span>" + '<span id="pxProbCount"></span></div><ul id="pxProblems"></ul></div></section>' +
      '<section class="card goals px-goals" aria-label="' + T("Goals") + '"><div class="row"><span class="label">' + T("Goals") + "</span>" + '<span class="note" id="pxGoalNote"></span></div><ul id="pxGoals" aria-live="polite"></ul></section>' +
      '<section class="card px-side">' +
      '<div class="px-graphs"><figure class="px-fig"><figcaption class="label">' + I("pipeline", 14) + " " + T("Your graph") + "</figcaption>" +
      '<div class="svg-wrap"><svg id="pxMine" role="img" aria-label="' + T("Job graph of your YAML") + '"></svg><div class="pg-empty" id="pxEmpty" hidden></div></div></figure>' +
      '<figure class="px-fig px-target"><figcaption class="label">' + I("check", 14) + " " + T("Target") + "</figcaption>" +
      '<div class="svg-wrap"><svg id="pxTarget" role="img" aria-label="' + T("Job graph you are aiming for") + '"></svg></div></figure></div>' +
      '<div class="px-done" id="pxDone" role="status" hidden></div>' +
      '<div class="px-actions"><button class="btn" id="pxHintBtn" aria-expanded="false" aria-controls="pxHint">' + I("bulb", 16) + " " + T("Hint") + "</button>" +
      '<button class="btn" id="pxSolBtn" aria-expanded="false" aria-controls="pxSol">' + I("eye", 16) + " " + T("Show solution") + "</button>" +
      (nextX ? '<a class="btn primary" href="#/practice/' + nextX.id + '">' + T("Next:") + " " + esc(nextX.title) + " " + I("arrowR", 16) + "</a>"
             : '<a class="btn primary" href="#/practice">' + T("All exercises") + " " + I("arrowR", 16) + "</a>") + "</div>" +
      '<div class="key px-hint" id="pxHint" hidden><span class="key-ic">' + I("bulb", 16) + '</span><div><span class="label">' + T("Hint") + "</span><p>" + x.hint + "</p></div></div>" +
      '<div class="code px-sol" id="pxSol" hidden><div class="code-title">' + T("Solution") + "</div>" + '<pre>' + ui.highlight(x.solution.replace(/\n$/, ""), "yaml") + "</pre></div>" +
      "</section></div></div>";

    var code = document.getElementById("pxCode"), gutter = document.getElementById("pxGutter");
    var mineSvg = document.getElementById("pxMine"), empty = document.getElementById("pxEmpty");
    var graph = null, debounce = null, wasSolved = !!st.solved[x.id];

    // target graph, drawn once
    var tg = AWSL.parsePipeline(x.solution), tScene = AWSL.layoutPipeline(tg);
    var tSvg = document.getElementById("pxTarget"), tDia = new AWSL.Diagram(tSvg, tScene), mineW = 0;
    function fitAll() { AWSL.fitSvg(tSvg, tScene.w, 0.6); if (mineW) AWSL.fitSvg(mineSvg, mineW, 0.7); }
    window.addEventListener("resize", fitAll);
    tDia.apply({ visible: allVisible(tScene), focus: null, status: {}, flows: [] });

    function allVisible(sc) { var v = new Set(); sc.nodes.forEach(function (n) { v.add(n.id); }); sc.groups.forEach(function (g) { v.add(g.id); }); return v; }
    function drawGutter() {
      var n = code.value.split("\n").length, bad = {}, warn = {}, s = "";
      (graph ? graph.issues : []).forEach(function (i) { if (i.line) (i.level === "error" ? bad : warn)[i.line] = true; });
      for (var i = 1; i <= n; i++) s += '<span class="' + (bad[i] ? "g-err" : warn[i] ? "g-warn" : "") + '">' + i + "</span>\n";
      gutter.innerHTML = s; gutter.scrollTop = code.scrollTop;
    }
    function gotoLine(line) {
      var lines = code.value.split("\n"), pos = 0;
      for (var i = 0; i < line - 1 && i < lines.length; i++) pos += lines[i].length + 1;
      code.focus(); code.setSelectionRange(pos, pos + (lines[line - 1] || "").length);
      var lh = parseFloat(getComputedStyle(code).lineHeight) || 20;
      code.scrollTop = Math.max(0, (line - 4) * lh);
    }
    code.addEventListener("scroll", function () { gutter.scrollTop = code.scrollTop; });
    code.addEventListener("keydown", function (e) {
      if (e.key !== "Tab") return;
      e.preventDefault();
      var a = code.selectionStart, b = code.selectionEnd;
      code.value = code.value.slice(0, a) + "  " + code.value.slice(b);
      code.selectionStart = code.selectionEnd = a + 2; onChange();
    });
    code.addEventListener("input", onChange);
    function onChange() { drawGutter(); clearTimeout(debounce); debounce = setTimeout(check, 250); }

    function check() {
      st = loadState();
      if (code.value === x.start) delete st.drafts[x.id]; else st.drafts[x.id] = code.value;
      graph = AWSL.parsePipeline(code.value);
      drawGutter();
      // problems
      var errs = graph.issues.filter(function (i) { return i.level === "error"; }).length, warns = graph.issues.length - errs;
      document.getElementById("pxProbCount").innerHTML = graph.issues.length
        ? '<span class="p-err">' + T(errs === 1 ? "{n} error" : "{n} errors", { n: errs }) + '</span> · <span class="p-warn">' + T(warns === 1 ? "{n} warning" : "{n} warnings", { n: warns }) + "</span>"
        : '<span class="p-ok">' + I("check", 13) + " " + T("no problems") + "</span>";
      var list = document.getElementById("pxProblems");
      list.innerHTML = graph.issues.length ? graph.issues.map(function (i, k) {
        return '<li class="p-' + (i.level === "error" ? "err" : "warn") + '" tabindex="0" role="button" data-k="' + k + '">' + I(i.level === "error" ? "x" : "flag", 14) +
          '<span class="mono ln">' + (i.line ? "L" + i.line : "") + "</span><span>" + esc(i.msg) + "</span></li>";
      }).join("") : '<li class="p-none muted">' + T("The parser found nothing wrong. Check the goals.") + "</li>";
      list.querySelectorAll("li[data-k]").forEach(function (li) { li.onclick = function () { var i = graph.issues[+li.dataset.k]; if (i.line) gotoLine(i.line); }; });
      list.onkeydown = function (e) { if (e.target.matches("li[data-k]") && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); e.target.click(); } };
    // goals
      var res = x.goals.map(function (g) { return AWSL.checkGoal(graph, g); });
      var met = res.filter(Boolean).length, solved = met === x.goals.length;
      document.getElementById("pxGoals").innerHTML = x.goals.map(function (g, k) {
        return '<li class="' + (res[k] ? "on" : "") + '"><span class="box" aria-hidden="true">' + (res[k] ? I("check", 12) : "") + "</span><span>" + g.label +
          '<span class="sr-only">' + (res[k] ? " (" + T("met") + ")" : " (" + T("not met yet") + ")") + "</span></span></li>";
      }).join("");
      document.getElementById("goalCount").textContent = met + " / " + x.goals.length;
      document.getElementById("pxGoalNote").textContent = solved ? T("All met") : T("{n} of {m} met", { n: met, m: x.goals.length });
      // your graph
      if (!graph.jobs.length) {
        mineSvg.innerHTML = ""; mineSvg.style.display = "none"; empty.hidden = false;
        empty.innerHTML = I("pipeline", 28) + "<p>" + T("No graph yet: the file can't be read. Fix the first problem on the left.") + "</p>";
      } else {
        mineSvg.style.display = ""; empty.hidden = true;
        var sc = AWSL.layoutPipeline(graph), d = new AWSL.Diagram(mineSvg, sc), status = {};
        mineW = sc.w; fitAll();
        if (solved) graph.jobs.forEach(function (j) { status[j.id] = "ok"; });
        d.apply({ visible: allVisible(sc), focus: null, status: status, flows: [] });
      }
      // solved banner
      var done = document.getElementById("pxDone");
      done.hidden = !solved;
      if (solved) {
        done.innerHTML = I("check", 18) + "<span>" + T("<b>Solved.</b> Your graph matches the target and every goal is met.") +
          (nextX ? "" : " " + T("That was the last exercise.")) + "</span>";
        st.solved[x.id] = true;
        if (!wasSolved) { wasSolved = true; ui.toast(T("Exercise solved. {n} of {m} done.", { n: AWSL.practiceSolved(), m: AWSL.practice.length })); }
      }
      saveState(st);
    }

    function toggle(btnId, boxId) {
      var b = document.getElementById(btnId), box = document.getElementById(boxId);
      b.onclick = function () { box.hidden = !box.hidden; b.setAttribute("aria-expanded", String(!box.hidden)); };
    }
    toggle("pxHintBtn", "pxHint"); toggle("pxSolBtn", "pxSol");
    document.getElementById("pxReset").onclick = function () { code.value = x.start; code.scrollTop = 0; onChange(); check(); code.focus(); };

    code.value = st.drafts[x.id] || x.start;
    drawGutter(); check();
    window.scrollTo(0, 0);
    fitAll();
    return { destroy: function () { clearTimeout(debounce); window.removeEventListener("resize", fitAll); }, title: x.title };
  }

  AWSL.renderPractice = function (view, ui, id) {
    var x = AWSL.practice.find(function (e) { return e.id === id; });
    return x ? (x.type === 'decision' ? renderDecision(view, ui, x) : renderExercise(view, ui, x)) : renderIndex(view, ui);
  };
})();
