/* Turns pipeline YAML (GitHub Actions, Azure DevOps or GitLab CI) into a job
   graph, finds common mistakes, and lays the graph out as a diagram scene. */
window.AWSL = window.AWSL || {};

(function () {
  var GITLAB_RESERVED = ["stages", "variables", "default", "include", "workflow", "image", "services",
                         "before_script", "after_script", "cache", "pages"];

  function T(s, v) { return AWSL.T ? AWSL.T(s, v) : s.replace(/\{(\w+)\}/g, function (m, k) { return v && v[k] !== undefined ? v[k] : m; }); }
  function asList(v) { return v === undefined || v === null ? [] : Array.isArray(v) ? v : [v]; }
  function escRe(s) { return String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }

  /* 1-based line where a job is defined, for the problems list. */
  function findLine(lines, id, kind) {
    var pats = kind === "azdo"
      ? [new RegExp("^\\s*-\\s*(job|deployment|stage):\\s*['\"]?" + escRe(id) + "['\"]?\\s*(#.*)?$")]
      : [new RegExp("^\\s*['\"]?" + escRe(id) + "['\"]?:\\s*(#.*)?$")];
    for (var i = 0; i < lines.length; i++) for (var p = 0; p < pats.length; p++) if (pats[p].test(lines[i])) return i + 1;
    return null;
  }
  function findText(lines, text, from) {
    for (var i = (from || 1) - 1; i < lines.length; i++) if (lines[i].indexOf(text) >= 0) return i + 1;
    return null;
  }

  function detect(doc) {
    if (!doc || typeof doc !== "object" || Array.isArray(doc)) return null;
    if (Array.isArray(doc.Stages) || (Array.isArray(doc.stages) && doc.stages.some(function(s){return s && Array.isArray(s.actions);}))) return "codepipeline";
    if (doc.phases && typeof doc.phases === "object" && !Array.isArray(doc.phases)) return "buildspec";
    if (doc.jobs && typeof doc.jobs === "object" && !Array.isArray(doc.jobs)) {
      var vals = Object.keys(doc.jobs).map(function (k) { return doc.jobs[k] || {}; });
      if (vals.some(function (j) { return j["runs-on"] || j.steps || j.needs || j.uses; })) return "github";
    }
    if (Array.isArray(doc.stages) && doc.stages.some(function (s) { return s && typeof s === "object" && ("stage" in s); })) return "azdo";
    if (Array.isArray(doc.jobs) && doc.jobs.some(function (j) { return j && (j.job || j.deployment); })) return "azdo";
    if (doc.trigger !== undefined || doc.pool !== undefined) return "azdo";
    var gl = Object.keys(doc).some(function (k) { return k[0] !== "." && GITLAB_RESERVED.indexOf(k) < 0 && doc[k] && typeof doc[k] === "object" && (doc[k].script || doc[k].extends || doc[k].stage || doc[k].trigger); });
    if (gl || (Array.isArray(doc.stages) && doc.stages.every(function (s) { return typeof s === "string"; }))) return "gitlab";
    return null;
  }


  /* AWS adapters share the existing graph, diagnostics, layout and simulator. */
  function nameLine(lines, key, value, from) {
    var pattern = new RegExp('["\\\']?' + key + '["\\\']?\\s*:\\s*["\\\']?' + escRe(String(value)) + '(?:["\\\']|\\s|,|$)');
    for (var i = (from || 1) - 1; i < lines.length; i++) if (pattern.test(lines[i])) return i + 1;
    return from || 1;
  }
  function field(o, lower, upper) { return o && (o[lower] !== undefined ? o[lower] : o[upper]); }
  function parseCodepipeline(doc, lines, out) {
    var prev = [], stageNames = Object.create(null), artifacts = Object.create(null);
    var stages = field(doc, "stages", "Stages");
    if (!Array.isArray(stages) || !stages.length) { out.issues.push({level:"error",line:1,msg:T("A CodePipeline needs a non-empty stages list.")}); return; }
    stages.forEach(function (stage, si) {
      var name = field(stage,"name","Name"), sid = typeof name === "string" ? name : "stage-" + (si + 1);
      var line = nameLine(lines,"[Nn]ame",sid);
      if (!name || typeof name !== "string") out.issues.push({level:"error",line:line,msg:T("A stage needs a literal name.")});
      if (stageNames[sid]) out.issues.push({level:"error",line:line,msg:T("Duplicate stage name: {name}.",{name:sid})});
      stageNames[sid] = true; out.stages.push({id:sid,name:sid,line:line});
      var actions = field(stage,"actions","Actions"), groups = Object.create(null), seen = Object.create(null);
      if (!Array.isArray(actions) || !actions.length) { out.issues.push({level:"error",line:line,msg:T("Stage {name} has no actions.",{name:sid})}); return; }
      actions.forEach(function(a, ai) {
        var an = field(a,"name","Name"), name = typeof an === "string" ? an : "action-" + (ai + 1), id = sid + "/" + name;
        var al = nameLine(lines,"[Nn]ame",name,line), order = field(a,"runOrder","RunOrder");
        if (order === undefined) order = 1;
        if (!Number.isInteger(order) || order < 1 || order > 999) { out.issues.push({level:"error",job:id,line:findText(lines,"runOrder",al)||findText(lines,"RunOrder",al)||al,msg:T("runOrder must be an integer from 1 to 999.")}); order = 1; }
        if (seen[name]) out.issues.push({level:"error",job:id,line:al,msg:T("Duplicate action name: {name}.",{name:name})});
        if (!an || typeof an !== "string") out.issues.push({level:"error",job:id,line:al,msg:T("An action needs a literal name.")});
        seen[name] = true;
        var type = field(a,"actionTypeId","ActionTypeId") || {}, category = field(type,"category","Category"), provider = field(type,"provider","Provider");
        if (!category || !provider) out.issues.push({level:"error",job:id,line:al,msg:T("An action needs a category and provider.")});
        if (si === 0 && category !== "Source") out.issues.push({level:"error",job:id,line:al,msg:T("The first CodePipeline stage must contain only Source actions.")});
        var j = {id:id,name:name,stage:sid,needs:[],gate:category === "Approval",gateLabel:category === "Approval" ? "Manual approval" : null,line:al,runner:provider||null,order:order, inputs:field(a,"inputArtifacts","InputArtifacts")||[],outputs:field(a,"outputArtifacts","OutputArtifacts")||[]};
        if (!Array.isArray(j.inputs) || !Array.isArray(j.outputs)) { out.issues.push({level:"error",job:id,line:al,msg:T("Artifact declarations must be lists.")}); j.inputs=[];j.outputs=[]; }
        (groups[order] = groups[order] || []).push(j); out.jobs.push(j);
      });
      var orders=Object.keys(groups).map(Number).sort(function(a,b){return a-b;}), previous=prev.slice();
      orders.forEach(function(order){
        groups[order].forEach(function(j){
          j.needs=previous.slice();
          j.inputs.forEach(function(a){var n=field(a,"name","Name"); if(!artifacts[n]) out.issues.push({level:"error",job:j.id,line:nameLine(lines,"[Nn]ame",n,j.line),msg:T("Artifact {name} is not produced by an earlier action group.",{name:String(n)})});});
        });
        groups[order].forEach(function(j){j.outputs.forEach(function(a){var n=field(a,"name","Name");if(artifacts[n]) out.issues.push({level:"error",job:j.id,line:j.line,msg:T("Artifact {name} is produced more than once.",{name:String(n)})}); artifacts[n]=j.id;});});
        previous=groups[order].map(function(j){return j.id;});
      });
      prev=previous;
    });
  }
  function parseBuildspec(doc, lines, out) {
    if (String(doc.version) !== "0.2") out.issues.push({level:"error",line:findLine(lines,"version")||1,msg:T("Use buildspec version 0.2 for shared shell state.")});
    var previous=[];
    Object.keys(doc.phases).forEach(function(name){if(["install","pre_build","build","post_build"].indexOf(name)<0) out.issues.push({level:"error",line:findLine(lines,name)||1,msg:T("Unknown buildspec phase: {name}.",{name:name})});});
    ["install","pre_build","build","post_build"].forEach(function(name){
      var phase=doc.phases[name]; if(!phase) return;
      var line=findLine(lines,name)||1, commands=phase.commands;
      if(!Array.isArray(commands)||!commands.length||commands.some(function(c){return typeof c!=="string";})) out.issues.push({level:"error",line:findText(lines,"commands",line)||line,msg:T("Phase commands must be a non-empty list of strings.")});
      var j={id:name,name:name,needs:previous.slice(),line:line,runner:"CodeBuild"};out.jobs.push(j);
      previous=[name];
      if(phase.finally){
        if(!Array.isArray(phase.finally)||phase.finally.some(function(c){return typeof c!=="string";})) out.issues.push({level:"error",line:findText(lines,"finally",line)||line,msg:T("finally must be a list of commands.")});
        var fid=name+"/finally";out.jobs.push({id:fid,name:"finally",needs:[name],always:true,line:findText(lines,"finally",line)||line,runner:"cleanup"});previous.push(fid);
      }
      if(phase["on-failure"]) out.issues.push({level:"warn",line:findText(lines,"on-failure",line)||line,msg:T("on-failure retry/continue behavior is not simulated.")});
    });
    if(doc.batch) out.issues.push({level:"warn",line:findLine(lines,"batch")||1,msg:T("Batch builds are not expanded by this visualizer.")});
  }
  function unwrapAws(doc, out) {
    if (!doc || typeof doc !== "object") return doc;
    if (doc.pipeline) { out.awsInput = true; return doc.pipeline; }
    if (doc.Type === "AWS::CodePipeline::Pipeline") { out.awsInput = true; return doc.Properties || {}; }
    if (doc.Resources) {
      var values=Object.keys(doc.Resources).map(function(k){return doc.Resources[k];}).filter(function(r){return r && r.Type === "AWS::CodePipeline::Pipeline";});
      if(values.length === 1) { out.awsInput = true; return values[0].Properties || {}; }
      if(values.length > 1) out.issues.push({level:"error",line:1,msg:T("Paste one CodePipeline resource at a time.")});
    }
    return doc;
  }
  var cfnTypes=[];
  ["Ref","GetAtt","Sub","Join","If","Equals","Not","And","Or","ImportValue","FindInMap","Select","Split","GetAZs","Base64","Condition"].forEach(function(tag){
    ["scalar","sequence","mapping"].forEach(function(kind){cfnTypes.push(new jsyaml.Type("!"+tag,{kind:kind,construct:function(v){var o={};o[tag]=v;return o;}}));});
  });
  var yamlSchema=jsyaml.DEFAULT_SCHEMA.extend(cfnTypes);

  function parseGithub(doc, lines, out) {
    var ids = Object.keys(doc.jobs);
    ids.forEach(function (id) {
      var j = doc.jobs[id] || {};
      out.jobs.push({ id: id, name: j.name || id, needs: asList(j.needs).map(String), gate: !!j.environment,
                      gateLabel: j.environment ? "environment: " + (typeof j.environment === "object" ? j.environment.name : j.environment) : null,
                      cond: j.if || null, runner: j["runs-on"] || (j.uses ? "reusable workflow" : null), line: findLine(lines, id, "github") });
      if (!j["runs-on"] && !j.uses) out.issues.push({ level: "error", job: id, line: findLine(lines, id), msg: T("Job “{job}” has no runs-on, so GitHub doesn't know which machine to use.", { job: id }) });
    });
    if (!doc.on && !doc[true]) out.issues.push({ level: "warn", line: 1, msg: T("No “on:” trigger. The workflow will never start.") });
  }

  function parseAzdo(doc, lines, out) {
    var stages = Array.isArray(doc.stages) ? doc.stages : [{ stage: "__single", jobs: doc.jobs || [] }];
    var prevStage = null;
    stages.forEach(function (s, si) {
      if (!s || typeof s !== "object") return;
      var sid = String(s.stage || ("stage" + (si + 1)));
      var deps = s.dependsOn === undefined ? (prevStage ? [prevStage] : []) : asList(s.dependsOn).map(String);
      out.stages.push({ id: sid, name: s.displayName || sid, dependsOn: deps, line: findLine(lines, sid, "azdo"), cond: s.condition || null });
      prevStage = sid;
      asList(s.jobs).forEach(function (j, ji) {
        if (!j || typeof j !== "object") return;
        var id = String(j.job || j.deployment || ("job" + (ji + 1)));
        var env = j.environment ? (typeof j.environment === "object" ? j.environment.name : j.environment) : null;
        out.jobs.push({ id: id, name: j.displayName || id, stage: sid, needs: asList(j.dependsOn).map(String), inStageNeeds: true,
                        gate: !!env, gateLabel: env ? "environment: " + env : null, cond: j.condition || s.condition || null,
                        runner: j.deployment ? "deployment job" : (j.pool && j.pool.vmImage) || (doc.pool && doc.pool.vmImage) || null,
                        line: findLine(lines, id, "azdo") });
      });
      if (!asList(s.jobs).length) out.issues.push({ level: "warn", line: findLine(lines, sid, "azdo"), msg: T("Stage “{stage}” has no jobs.", { stage: sid }) });
    });
    // stage-level dependencies become edges from the last jobs of a stage to the first jobs of the next
    var stageIds = out.stages.map(function (s) { return s.id; });
    out.stages.forEach(function (s) {
      s.dependsOn.forEach(function (d) {
        if (stageIds.indexOf(d) < 0) out.issues.push({ level: "error", line: findText(lines, d, s.line) || s.line, msg: T("Stage “{stage}” depends on “{dep}”, but no stage has that name.", { stage: s.id, dep: d }), missing: d });
      });
    });
    out.jobs.forEach(function (j) {
      var mine = out.jobs.filter(function (x) { return x.stage === j.stage; }).map(function (x) { return x.id; });
      j.needs.forEach(function (n) {
        if (mine.indexOf(n) < 0) out.issues.push({ level: "error", job: j.id, line: findText(lines, n, j.line) || j.line, msg: T("Job “{job}” depends on “{dep}”, which is not a job in the same stage.", { job: j.id, dep: n }), missing: n });
      });
    });
    out.stages.forEach(function (s) {
      var inStage = out.jobs.filter(function (j) { return j.stage === s.id; });
      var firsts = inStage.filter(function (j) { return !j.needs.length; });
      s.dependsOn.forEach(function (d) {
        var up = out.jobs.filter(function (j) { return j.stage === d; });
        var lasts = up.filter(function (u) { return !up.some(function (o) { return o.needs.indexOf(u.id) >= 0; }); });
        firsts.forEach(function (f) { lasts.forEach(function (l) { if (f.needs.indexOf(l.id) < 0) f.needs.push(l.id); f.stageEdge = true; }); });
      });
    });
  }

  function parseGitlab(doc, lines, out) {
    var stages = Array.isArray(doc.stages) ? doc.stages.map(String) : [".pre", "build", "test", "deploy", ".post"];
    var names = Object.keys(doc).filter(function (k) { return k[0] !== "." && GITLAB_RESERVED.indexOf(k) < 0 && doc[k] && typeof doc[k] === "object" && !Array.isArray(doc[k]); });
    names.forEach(function (id) {
      var j = doc[id];
      var stage = j.stage ? String(j.stage) : "test";
      var manual = j.when === "manual" || asList(j.rules).some(function (r) { return r && r.when === "manual"; });
      var needs = j.needs === undefined ? null : asList(j.needs).map(function (n) { return typeof n === "object" ? String(n.job) : String(n); });
      out.jobs.push({ id: id, name: id, stage: stage, needs: needs || [], explicitNeeds: needs !== null, gate: manual, gateLabel: manual ? "when: manual" : null,
                      cond: j.rules ? "rules" : null, runner: j.image || (doc.default && doc.default.image) || doc.image || null, line: findLine(lines, id, "gitlab") });
      if (stages.indexOf(stage) < 0) out.issues.push({ level: "error", job: id, line: findText(lines, "stage:", findLine(lines, id)) || findLine(lines, id), msg: T("Job “{job}” uses stage “{stage}”, which is not listed in stages:.", { job: id, stage: stage }) });
      asList(j.extends).forEach(function (e) {
        if (!(e in doc)) out.issues.push({ level: "error", job: id, line: findText(lines, "extends", findLine(lines, id)) || findLine(lines, id), msg: T("Job “{job}” extends “{dep}”, which does not exist.", { job: id, dep: e }) });
      });
      if (!j.script && !j.extends && !j.trigger) out.issues.push({ level: "error", job: id, line: findLine(lines, id), msg: T("Job “{job}” has no script:.", { job: id }) });
    });
    // jobs without needs wait for every job in the previous non-empty stage
    var used = stages.filter(function (s) { return out.jobs.some(function (j) { return j.stage === s; }); });
    out.jobs.forEach(function (j) {
      if (j.explicitNeeds) return;
      var si = used.indexOf(j.stage);
      if (si > 0) out.jobs.filter(function (x) { return x.stage === used[si - 1]; }).forEach(function (x) { j.needs.push(x.id); });
      j.stageEdge = true;
    });
    used.forEach(function (s) { out.stages.push({ id: s, name: s }); });
  }

  function findCycles(jobs) {
    var byId = Object.create(null), state = Object.create(null), cycles = [];
    jobs.forEach(function (j) { byId[j.id] = j; });
    function visit(id, path) {
      if (state[id] === 2) return;
      if (state[id] === 1) { cycles.push(path.slice(path.indexOf(id)).concat(id)); return; }
      state[id] = 1;
      (byId[id] ? byId[id].needs : []).forEach(function (n) { if (byId[n]) visit(n, path.concat(id)); });
      state[id] = 2;
    }
    jobs.forEach(function (j) { visit(j.id, []); });
    return cycles;
  }

  AWSL.parsePipeline = function (text) {
    var lines = text.split("\n");
    if (text.length > 200000) return {platform:null,jobs:[],stages:[],issues:[{level:"error",line:1,msg:T("This learning editor accepts up to 200,000 characters.")}]};
    var out = { platform: null, jobs: [], stages: [], issues: [] };
    lines.forEach(function (l, i) {
      if (l.indexOf("\t") >= 0) out.issues.push({ level: "error", line: i + 1, msg: T("Tab character. YAML indentation must use spaces only.") });
    });
    var doc;
    try { doc = jsyaml.load(text.replace(/\t/g, "  "), {schema:yamlSchema}); }
    catch (e) {
      out.issues.push({ level: "error", line: e.mark ? Math.min(lines.length, e.mark.line + 1) : 1, msg: T("YAML can't be read: {reason}.", { reason: e.reason || e.message }) });
      return out;
    }
    doc = unwrapAws(doc, out);
    out.platform = out.awsInput ? "codepipeline" : detect(doc);
    if (!out.platform) {
      if (text.trim() && !out.issues.length) out.issues.push({ level: "error", line: 1, msg: T("This does not look like GitHub Actions, CodePipeline, buildspec or GitLab CI.") });
      return out;
    }
    if (out.platform === "codepipeline") parseCodepipeline(doc, lines, out);
    else if (out.platform === "buildspec") parseBuildspec(doc, lines, out);
    else if (out.platform === "github") parseGithub(doc, lines, out);
    else if (out.platform === "azdo") parseAzdo(doc, lines, out);
    else parseGitlab(doc, lines, out);

    if (out.jobs.length > 200) { out.jobs = []; out.issues.push({level:"error",line:1,msg:T("This learning editor supports up to 200 jobs or actions.")}); return out; }
    var ids = out.jobs.map(function (j) { return j.id; });
    if (out.platform !== "azdo") out.jobs.forEach(function (j) {
      j.needs.forEach(function (n) {
        if (ids.indexOf(n) >= 0) return;
        var byName = out.jobs.find(function (x) { return x.name === n; });
        out.issues.push({ level: "error", job: j.id, line: findText(lines, n, j.line) || j.line, missing: n,
          msg: T("Job “{job}” needs “{dep}”, but no job has that id.", { job: j.id, dep: n }) +
               (byName ? " " + T("Use the job id “{id}”, not its display name.", { id: byName.id }) : "") });
      });
    });
    out.jobs.forEach(function (j) {
      if (j.needs.indexOf(j.id) >= 0) out.issues.push({ level: "error", job: j.id, line: j.line, msg: T("Job “{job}” needs itself.", { job: j.id }) });
    });
    findCycles(out.jobs).forEach(function (c) {
      out.issues.push({ level: "error", job: c[0], line: (out.jobs.find(function (j) { return j.id === c[0]; }) || {}).line,
                        msg: T("Cycle: {path}. These jobs wait for each other forever.", { path: c.join(" → ") }), cycle: c });
    });
    // A deploy-like job that starts at once is almost always a missing dependency.
    if (out.platform !== "codepipeline" && out.platform !== "buildspec" && out.jobs.length > 1) out.jobs.forEach(function (j) {
      if (!j.needs.length && /deploy|release|prod|provision|smoke|publish/i.test(j.id + " " + j.name))
        out.issues.push({ level: "warn", job: j.id, line: j.line, msg: T("“{job}” has nothing before it, so it starts as soon as the run begins. Is a needs/dependsOn missing?", { job: j.id }) });
    });
    out.issues.sort(function (a, b) { return (a.line || 0) - (b.line || 0); });
    return out;
  };

  /* ---------- layout into a diagram scene ---------- */
  var ICONS = [[/lint|valid|check|bicep/i, "search"], [/build|compile|restore/i, "gear"], [/test|unit/i, "check"],
               [/scan|secur|audit/i, "shield"], [/preview|what.?if|plan/i, "eye"], [/approv|gate/i, "flag"],
               [/deploy|provision|release|publish|infra/i, "rocket"], [/smoke|verify|health|monitor/i, "pulse"],
               [/summary|report|notify/i, "doc"]];
  function iconFor(j) { for (var i = 0; i < ICONS.length; i++) if (ICONS[i][0].test(j.id + " " + j.name)) return ICONS[i][1]; return "pipeline"; }
  function short(s, n) { s = String(s); return s.length > n ? s.slice(0, n - 1) + "…" : s; }

  AWSL.layoutPipeline = function (g) {
    var NW = 200, NH = 62, GX = 52, GY = 30, PAD = 34, TOP = 56;
    var byId = Object.create(null), level = Object.create(null);
    g.jobs.forEach(function (j) { byId[j.id] = j; });
    var missing = [];
    g.issues.forEach(function (i) { if (i.missing && !byId[i.missing] && missing.indexOf(i.missing) < 0) missing.push(i.missing); });
    var cycleEdges = {};
    var backEdge = {};   // the edge that closes each cycle is drawn as a loop and ignored for layout
    g.issues.forEach(function (i) {
      if (!i.cycle) return;
      for (var k = 0; k < i.cycle.length - 1; k++) cycleEdges[i.cycle[k] + ">" + i.cycle[k + 1]] = true;
      backEdge[i.cycle[i.cycle.length - 2] + ">" + i.cycle[i.cycle.length - 1]] = true;
    });
    function lv(id, seen) {
      if (level[id] !== undefined) return level[id];
      if (seen[id]) return 0;
      seen[id] = true;
      var j = byId[id], m = 0;
      if (j) j.needs.forEach(function (n) {
        if (!byId[n]) m = Math.max(m, 1);                       // missing job sits one column to the left
        else if (!backEdge[id + ">" + n]) m = Math.max(m, lv(n, seen) + 1);
      });
      level[id] = m; return m;
    }
    g.jobs.forEach(function (j) { lv(j.id, {}); });
    missing.forEach(function (m) { level["?" + m] = 0; });

    var cols = {};
    var order = g.jobs.map(function (j) { return j.id; }).concat(missing.map(function (m) { return "?" + m; }));
    var stageOrder = g.stages.map(function (s) { return s.id; });
    order.sort(function (a, b) {
      var sa = byId[a] ? stageOrder.indexOf(byId[a].stage) : 99, sb = byId[b] ? stageOrder.indexOf(byId[b].stage) : 99;
      return sa - sb;
    });
    order.forEach(function (id) { (cols[level[id]] = cols[level[id]] || []).push(id); });
    var nCols = Object.keys(cols).length ? Math.max.apply(null, Object.keys(cols).map(Number)) + 1 : 1;
    var maxRows = Math.max.apply(null, [1].concat(Object.keys(cols).map(function (k) { return cols[k].length; })));
    var hasGroups = g.platform !== "github" && g.stages.length > 0 && !(g.stages.length === 1 && g.stages[0].id === "__single");
    var top = TOP + (hasGroups ? 30 : 0);
    var W = Math.max(560, PAD * 2 + nCols * NW + (nCols - 1) * GX);
    var hasLoop = Object.keys(backEdge).length > 0;
    var H = Math.max(260, top + maxRows * NH + (maxRows - 1) * GY + PAD + (hasGroups ? 16 : 0) + (hasLoop ? 70 : 0));

    var errJobs = {}, warnJobs = {};
    g.issues.forEach(function (i) { if (i.job) (i.level === "error" ? errJobs : warnJobs)[i.job] = true; });
    var scene = { w: W, h: H, groups: [], nodes: [], edges: [] }, pos = Object.create(null);
    Object.keys(cols).forEach(function (c) {
      var ids = cols[c], colH = ids.length * NH + (ids.length - 1) * GY;
      var y0 = top + ((H - top - PAD - (hasGroups ? 16 : 0) - (hasLoop ? 70 : 0)) - colH) / 2;
      ids.forEach(function (id, r) {
        var x = PAD + c * (NW + GX), y = y0 + r * (NH + GY);
        pos[id] = { x: x, y: y };
        if (id[0] === "?") {
          scene.nodes.push({ id: id, x: x, y: y, w: NW, h: NH, label: short(id.slice(1), 16), sub: T("no such job"), icon: "x", tone: "red", flag: "error", ghost: true });
          return;
        }
        var j = byId[id];
        var sub = j.gate ? short(j.gateLabel, 18) : j.name !== j.id ? short(j.name, 18) : short(j.runner || (j.stage ? "stage: " + j.stage : "job"), 18);
        scene.nodes.push({ id: id, x: x, y: y, w: NW, h: NH, label: short(id, 16), sub: sub, icon: j.gate ? "flag" : iconFor(j),
                           tone: errJobs[id] ? "red" : j.gate ? "orange" : "blue", flag: errJobs[id] ? "error" : warnJobs[id] ? "warn" : null });
      });
    });
    if (hasGroups) {
      g.stages.forEach(function (s, si) {
        var members = g.jobs.filter(function (j) { return j.stage === s.id; }).map(function (j) { return pos[j.id]; });
        if (!members.length) return;
        var x1 = Math.min.apply(null, members.map(function (p) { return p.x; })) - 14, y1 = Math.min.apply(null, members.map(function (p) { return p.y; })) - 34;
        var x2 = Math.max.apply(null, members.map(function (p) { return p.x; })) + NW + 14, y2 = Math.max.apply(null, members.map(function (p) { return p.y; })) + NH + 14;
        scene.groups.push({ id: "stage:" + s.id, x: x1, y: y1, w: x2 - x1, h: y2 - y1, label: short(s.name, 22), sub: T("stage {n}", { n: si + 1 }), tone: ["gray", "teal", "purple"][si % 3] });
      });
    }
    g.jobs.forEach(function (j) {
      j.needs.forEach(function (n) {
        var from = byId[n] ? n : "?" + n;
        if (!pos[from]) return;
        var back = level[from] >= level[j.id];
        scene.edges.push({ id: from + "->" + j.id, from: from, to: j.id, dashed: !byId[n] || !!j.stageEdge && g.platform === "gitlab",
                           dir: "h", loop: back, broken: !byId[n] || !!cycleEdges[j.id + ">" + n] });
      });
    });
    return scene;
  };
})();
