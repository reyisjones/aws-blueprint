// Run from anywhere: node tools/check_es.js
// Checks the Spanish overlays: every interface key translated, overlays aligned with the English source.
const vm = require("vm"), fs = require("fs"), path = require("path");
const S = require("path").join(__dirname, "..") + "/";
global.window = global; global.localStorage = { getItem: () => null, setItem: () => {} };
global.navigator = { language: "en" };
const load = f => vm.runInThisContext(fs.readFileSync(S + f, "utf8"), { filename: f });
["js/course.js", "js/i18n.js", "js/i18n-es.js"].forEach(load);
fs.readdirSync(S + "lessons").forEach(f => load("lessons/" + f));
if (fs.existsSync(S + "lessons-es")) fs.readdirSync(S + "lessons-es").forEach(f => load("lessons-es/" + f));
load("js/practice-exercises.js"); load("js/practice-es.js"); load("js/cheatsheets.js"); load("js/cheatsheets-es.js");
let bad = 0; const fail = m => { bad++; console.log("✗ " + m); };

// 1. interface keys
const src = ["js/app.js", "js/playground.js", "js/pipeline-graph.js", "js/practice.js", "js/cheatsheets.js"].map(f => fs.readFileSync(S + f, "utf8")).join("\n");
const keys = new Set();
for (const m of src.matchAll(/T\((?:[^()"]*?\?\s*)?"((?:[^"\\]|\\.)*)"(?:\s*:\s*"((?:[^"\\]|\\.)*)")?/g)) { keys.add(JSON.parse('"' + m[1] + '"')); if (m[2]) keys.add(JSON.parse('"' + m[2] + '"')); }
["Problem", "Concept", "Code", "Try it", "Recap", "Trigger", "Debug", "Running", "Beginner", "Intermediate", "Advanced"].forEach(k => keys.add(k));
JSON.parse(fs.readFileSync(S + "js/playground-templates.js", "utf8").replace(/^[^\[]*/, "").replace(/;\s*$/, "")).forEach(t => keys.add(t.title));
const missing = [...keys].filter(k => !(k in AWSL.es.ui));
missing.forEach(k => fail("ui key missing: " + k));
// placeholders must match
for (const k of keys) if (AWSL.es.ui[k] !== undefined) {
  const a = (k.match(/\{\w+\}/g) || []).sort().join(), b = (AWSL.es.ui[k].match(/\{\w+\}/g) || []).sort().join();
  if (a !== b) fail("placeholders differ: " + k);
}
// 2. titles
AWSL.flatLessons().forEach(l => { if (!AWSL.es.titles[l.id]) fail("title missing: " + l.id); });
AWSL.modules.forEach(m => { if (!AWSL.es.modules[m.n]) fail("module missing: " + m.n); });
// 3. practice
AWSL.practice.forEach(x => { const o = AWSL.es.practice[x.id]; if (!o) return fail("practice missing: " + x.id);
  if (!o.title || !o.task || !o.hint) fail("practice incomplete: " + x.id);
  if (x.type === 'decision') {
    if (!o.choices || o.choices.length !== x.choices.length) fail('practice choices count: '+x.id);
    else o.choices.forEach(c=>{if(!c.label||!c.feedback)fail('practice choice incomplete: '+x.id);if('code' in c||'correct' in c)fail('overlay changes exercise logic: '+x.id);});
  }
  if ((o.goals || []).length !== x.goals.length) fail("practice goals count: " + x.id); });
// 4. cheatsheets
AWSL.cheatsheets.forEach(c => { const o = AWSL.es.cheatsheets[c.id]; if (!o) return fail("sheet missing: " + c.id);
  if (o.blocks.length !== c.blocks.length) return fail("sheet block count: " + c.id);
  c.blocks.forEach((b, i) => { const e = o.blocks[i];
    if (!!b.code !== !!e.code) fail(`sheet ${c.id} block ${i}: code mismatch`);
    if (b.table && (!e.table || e.table.rows.length !== b.table.rows.length || e.table.cols.length !== b.table.cols.length)) fail(`sheet ${c.id} block ${i}: table shape`);
    if (b.table) b.table.rows.forEach((r, j) => { if (e.table.rows[j].length !== r.length) fail(`sheet ${c.id} block ${i} row ${j}: cells`); });
    if (b.list && (!e.list || e.list.length !== b.list.length)) fail(`sheet ${c.id} block ${i}: list`);
    if (b.h && !e.h) fail(`sheet ${c.id} block ${i}: heading`);
    if (b.p && !e.p) fail(`sheet ${c.id} block ${i}: paragraph`);
    if (b.code && e.text && e.text !== b.code.text) fail(`sheet ${c.id} block ${i}: code lines differ`);
  }); });
// 5. lessons
const tags = s => (String(s).match(/<\/?[a-z]+/g) || []).join();
let done = 0;
Object.keys(AWSL.lessons).forEach(id => {
  const L = AWSL.lessons[id], o = AWSL.es.lessons[id];
  if (!o) { fail("lesson overlay missing: " + id); return; }
  done++;
  const chk = (c, m) => { if (!c) fail(id + ": " + m); };
  chk(o.t && o.s, "title/subtitle");
  chk(!("scene" in o), "overlay must not replace scenes");
  chk((o.learn || []).length === (L.learn || []).length, "learn count");
  chk((o.legend || []).length === (L.legend || []).length, "legend count");
  chk((o.metrics || []).length === (L.metrics || []).length, "metrics count");
  chk(o.steps.length === L.steps.length, "step count " + o.steps.length + " vs " + L.steps.length);
  L.steps.forEach((s, i) => { const e = o.steps[i] || {};
    Object.keys(e).forEach(k => chk(["short","title","body","key","code","m"].includes(k), "overlay changes non-text field " + k));
    if (e.code) chk(typeof e.code === "string", "code overlay must be a title only");
    chk(e.short && e.title, `step ${i + 1} short/title`);
    chk((e.body || []).length === (s.body || []).length, `step ${i + 1} body paragraphs ${(e.body || []).length} vs ${(s.body || []).length}`);
    (s.body || []).forEach((p, k) => { if (e.body && tags(p) !== tags(e.body[k])) fail(`${id}: step ${i + 1} p${k + 1} tags differ`); });
    chk(!!s.key === !!e.key, `step ${i + 1} key`);
    if (s.key && e.key && tags(s.key) !== tags(e.key)) fail(`${id}: step ${i + 1} key tags differ`);
    chk(!s.code || e.code, `step ${i + 1} code title`);
    if (e.m) Object.keys(e.m).forEach(k => chk(s.metrics && k in s.metrics, `step ${i + 1} metric ${k} not in source`));
  });
  const ids = new Set([...L.scene.nodes, ...(L.scene.groups || [])].map(n => n.id));
  Object.keys(o.nodes || {}).forEach(k => chk(ids.has(k), "unknown node " + k));
  const eids = new Set(L.scene.edges.map(e => e.id));
  Object.keys(o.edges || {}).forEach(k => chk(eids.has(k), "unknown edge " + k));
});
console.log(`ui keys: ${keys.size}, missing: ${missing.length}; lessons translated: ${done}/${Object.keys(AWSL.lessons).length}; problems: ${bad}`);
process.exit(bad ? 1 : 0);
