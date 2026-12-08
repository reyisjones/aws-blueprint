#!/usr/bin/env node
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.join(__dirname,'..'), c={};c.window=c;vm.createContext(c);
const load=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),c,{filename:f});
load('js/course.js');load('js/icons.js');
for(const f of fs.readdirSync(path.join(root,'lessons')).filter(x=>x.endsWith('.js')))load('lessons/'+f);
const flat=c.AWSL.flatLessons();assert.equal(flat.length,36,'Full course map must have 36 lessons');
assert.equal(new Set(flat.map(l=>l.id)).size,36,'Lesson IDs must be unique');
let count=0;
for(const l of flat){const L=c.AWSL.lessons[l.id];assert(L,l.id+' missing');assert(L.steps.length>=6&&L.steps.length<=10,l.id+' step count');assert(L.learn.length&&L.steps.some(s=>s.key),l.id+' learning goals/key');
const ids=new Set([...L.scene.nodes,...L.scene.groups].map(n=>n.id));assert.equal(ids.size,L.scene.nodes.length+L.scene.groups.length,l.id+' duplicate IDs');
for(const e of L.scene.edges){assert(ids.has(e.from)&&ids.has(e.to),l.id+' broken edge');ids.add(e.id)}
for(const n of L.scene.nodes)assert(c.AWSL.icons[n.icon],l.id+' unknown icon');
for(const s of L.steps){assert(s.title&&s.body.length,l.id+' empty step');for(const key of ['show','add','remove','focus','hideEdges'])for(const id of s[key]||[])assert(ids.has(id),l.id+' unknown step reference '+id);for(const f of s.flows||[])assert(ids.has(f.edge),l.id+' unknown flow');count++}
assert(L.steps.at(-1).body.some(x=>x.includes('https://')),l.id+' needs source link');}
console.log(`Content: ${flat.length} lessons, ${count} steps; scenes, icons, references and learning goals valid.`);
