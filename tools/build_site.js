#!/usr/bin/env node
// Builds the publishable site into _site/ and validates it. No dependencies (Node 18+).
// Usage: node tools/build_site.js [outDir]
// Fails (exit 1) on: missing referenced files, JavaScript syntax errors, lessons not wired in,
// a missing Content Security Policy, or anything that looks like a secret or a local path.
"use strict";
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const ROOT = path.join(__dirname, "..");
const OUT = path.resolve(ROOT, process.argv[2] || "_site");

// Never allow a typo in the output path to delete source files.
if (path.dirname(OUT) !== ROOT || !/^_site(?:[-_][a-z0-9-]+)?$/.test(path.basename(OUT))) {
  throw new Error("Output must be _site or _site-<name> directly inside the project.");
}

// Only these paths are published. Everything else (tools, samples, design docs, Git files) stays out.
const PUBLISH = [
  "index.html", "css", "js", "lessons", "lessons-es", "fonts", "licenses",
  "design/system/tokens.css",
  "LICENSE", "LEGAL.md", "SECURITY.md", "THIRD_PARTY_NOTICES.md"
];

const problems = [];
const fail = (msg) => problems.push(msg);
const rel = (p) => path.relative(ROOT, p).split(path.sep).join("/");

function walk(p, out = []) {
  const st = fs.statSync(p);
  if (st.isDirectory()) fs.readdirSync(p).sort().forEach((n) => walk(path.join(p, n), out));
  else out.push(p);
  return out;
}

// 1. Copy the allowlisted files into a clean output folder.
fs.rmSync(OUT, { recursive: true, force: true });
const files = [];
for (const item of PUBLISH) {
  const src = path.join(ROOT, item);
  if (!fs.existsSync(src)) { fail(`missing publish path: ${item}`); continue; }
  for (const f of walk(src)) {
    const dest = path.join(OUT, rel(f));
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(f, dest);
    files.push(rel(f));
  }
}
const published = new Set(files);
const isLocal = (u) => u && !/^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(u);
const resolveFrom = (fromFile, u) => path.posix.normalize(path.posix.join(path.posix.dirname(fromFile), u.split(/[?#]/)[0]));

// 2. Every local reference in index.html, the CSS and the scripts must be published.
const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
for (const m of html.matchAll(/\b(?:src|href)="([^"]+)"/g)) {
  if (isLocal(m[1]) && !published.has(resolveFrom("index.html", m[1]))) fail(`index.html references a file that is not published: ${m[1]}`);
}
for (const f of files.filter((f) => f.endsWith(".css"))) {
  const css = fs.readFileSync(path.join(ROOT, f), "utf8");
  for (const m of css.matchAll(/url\(\s*['"]?([^'")]+)['"]?\s*\)/g)) {
    if (isLocal(m[1]) && !published.has(resolveFrom(f, m[1]))) fail(`${f} references a missing file: ${m[1]}`);
  }
}
for (const f of files.filter((f) => f.endsWith(".js") && !f.includes("/vendor/"))) {
  const js = fs.readFileSync(path.join(ROOT, f), "utf8");
  for (const m of js.matchAll(/href=\\?"([^"\\]+)\\?"/g)) {
    const u = m[1];
    if (isLocal(u) && !u.includes("'") && !u.includes("+") && !published.has(resolveFrom("index.html", u))) fail(`${f} links to a file that is not published: ${u}`);
  }
}

// 3. Every script tag points at a published file, and every lesson in the course map is loaded.
const scripts = [...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map((m) => m[1]);
const vm = require("vm");
const context = {}; context.window = context;
vm.runInNewContext(fs.readFileSync(path.join(ROOT, "js/course.js"), "utf8"), context);
const courseIds = context.AWSL.flatLessons().map(l => l.id);
for (const id of courseIds) {
  if (!scripts.includes(`lessons/${id}.js`)) fail(`lesson ${id} is not loaded by index.html`);
  if (published.has(`lessons-es/${id}.js`) && !scripts.includes(`lessons-es/${id}.js`)) fail(`Spanish lesson ${id} is not loaded by index.html`);
}
if (scripts[scripts.length - 1] !== "js/app.js") fail("js/app.js must be the last script");

// 4. JavaScript must parse.
for (const f of files.filter((f) => f.endsWith(".js"))) {
  try { execFileSync(process.execPath, ["--check", path.join(ROOT, f)], { stdio: "pipe" }); }
  catch (e) { fail(`syntax error in ${f}: ${String(e.stderr).split("\n").slice(0, 4).join(" ")}`); }
}

// 5. Security: CSP present, no inline scripts, nothing sensitive published.
if (!/http-equiv="Content-Security-Policy"[^>]*default-src 'none'/.test(html)) fail("index.html has no strict Content-Security-Policy");
if (/<script(?![^>]*\bsrc=)[^>]*>/i.test(html)) fail("index.html contains an inline script");
const FORBIDDEN_NAMES = /(^|\/)(\.env(\..*)?|\.DS_Store|.*\.(pem|key|pfx|p12|publishsettings)|local\.settings\.json)$/i;
const SENSITIVE = [
  [/\/Users\/[A-Za-z]/, "a macOS home path"], [/\/home\/[a-z]/, "a Linux home path"], [/\/sessions\/[a-z0-9-]/, "a session path"],
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, "a private key"], [/\bgh[pousr]_[A-Za-z0-9]{30,}/, "a GitHub token"],
  [/\bAKIA[0-9A-Z]{16}\b/, "an AWS key"], [/AccountKey=[A-Za-z0-9+/=]{30,}/, "a storage account key"],
  [/\bsk-[A-Za-z0-9]{32,}/, "an API key"], [/\bxox[abp]-[A-Za-z0-9-]{10,}/, "a Slack token"]
];
for (const f of files) {
  if (FORBIDDEN_NAMES.test(f)) fail(`sensitive file would be published: ${f}`);
  if (/\.(woff2|png|jpg|ico)$/i.test(f)) continue;
  const text = fs.readFileSync(path.join(ROOT, f), "utf8");
  for (const [re, what] of SENSITIVE) if (re.test(text)) fail(`${f} contains ${what}`);
}

if (problems.length) {
  console.error(`Build failed with ${problems.length} problem(s):`);
  problems.forEach((p) => console.error("  ✗ " + p));
  process.exit(1);
}
const bytes = files.reduce((n, f) => n + fs.statSync(path.join(ROOT, f)).size, 0);
console.log(`Site built in ${rel(OUT) || OUT}: ${files.length} files, ${(bytes / 1024).toFixed(0)} KB, ${courseIds.length} lessons, ${scripts.length} scripts. All checks passed.`);
