#!/usr/bin/env node
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.join(__dirname,'..'),c={};c.window=c;vm.createContext(c);
for(const f of ['js/vendor/js-yaml.min.js','js/pipeline-graph.js','js/playground-templates.js','js/practice-exercises.js'])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),c,{filename:f});
const A=c.AWSL;let valid=0,broken=0;
for(const t of A.pipelineTemplates){const g=A.parsePipeline(t.text);assert(g.platform,t.id+' detection');
if(t.kind==='bug'){assert(g.issues.length,t.id+' must diagnose its bug');for(const i of g.issues)assert(Number.isInteger(i.line)&&i.line>0&&i.line<=t.text.split('\n').length,t.id+' incorrect line');broken++;}
else {assert(!g.issues.some(x=>x.level==='error'),t.id+': '+JSON.stringify(g.issues));assert(g.jobs.length,t.id+' no jobs');valid++;}
const sc=A.layoutPipeline(g);assert(sc.nodes.length,t.id+' no graph');assert(sc.nodes.every(n=>Number.isFinite(n.x)&&Number.isFinite(n.y)),t.id+' layout');}
assert.equal(A.practice.length,14);
for(const x of A.practice.filter(x=>x.type!=='decision')){const start=A.parsePipeline(x.start),sol=A.parsePipeline(x.solution);assert(x.goals.some(goal=>!A.checkGoal(start,goal)),x.id+' starts solved');assert(x.goals.every(goal=>A.checkGoal(sol,goal)),x.id+' solution fails goals');}
const cp=A.parsePipeline(A.practice.find(x=>x.id==='cp-parallel').solution);
assert(!cp.jobs.find(j=>j.name==='Test').needs.includes('Release/Lint'),'equal runOrder must remain parallel');
assert(cp.jobs.find(j=>j.name==='Execute').needs.includes('Release/Test'),'later runOrder must wait for both');
const bs=A.parsePipeline(fs.readFileSync(path.join(root,'samples/buildspec.yml'),'utf8'));
assert(bs.jobs.find(j=>j.id==='build/finally').always,'finally must run after failed phase commands');
const raw={pipeline:{stages:[{name:'Source',actions:[{name:'Fetch',actionTypeId:{category:'Source',provider:'S3'}}]}]}};
assert.equal(A.parsePipeline(JSON.stringify(raw)).jobs.length,1,'raw JSON');
assert.equal(A.parsePipeline('jobs: [').issues[0].line,1,'parse error line');
for(const text of ['null','[]','{}','phases: []','pipeline: false','stages: [null]'])assert.doesNotThrow(()=>A.parsePipeline(text));
console.log(`Pipelines: ${valid} valid templates, ${broken} diagnosed broken templates; 10 solutions verified; AWS ordering/finally fixtures passed.`);
const linePatterns={
 'broken-gh-wait':/^  deploy:/,
 'broken-gh-name':/^    needs: Build app/,
 'broken-gh-cycle':/^  build:/,
 'broken-gl-stage':/^  stage: verify/,
 'broken-cp-order':/"runOrder": 0/,
 'broken-cp-artifact':/"name": "MissingArtifact"/
};
for(const t of A.pipelineTemplates.filter(t=>t.kind==='bug')){const expected=t.text.split('\n').findIndex(l=>linePatterns[t.id].test(l))+1;assert(A.parsePipeline(t.text).issues.some(i=>i.line===expected),t.id+' intended bug must point to exact source line '+expected)}
const proto=A.parsePipeline('on: [push]\njobs:\n  __proto__:\n    runs-on: ubuntu-latest\n    steps: [{run: echo safe}]\n');assert(A.layoutPipeline(proto).nodes.some(n=>n.id==='__proto__'));

assert(A.parsePipeline('{"pipeline":{"stages":[]}}').issues.some(i=>i.level==="error"),"empty AWS stages must be diagnosed");
assert.equal(A.parsePipeline(JSON.stringify({Type:"AWS::CodePipeline::Pipeline",Properties:{Stages:[{Name:"Source",Actions:[{Name:"Fetch",ActionTypeId:{Category:"Source",Provider:"S3"}}]}]}})).jobs.length,1,"standalone CloudFormation resource");

const decisions=A.practice.filter(x=>x.type==='decision');
assert.equal(decisions.length,4);
for(const x of decisions){assert.equal(x.choices.filter(c=>c.correct).length,1,x.id+' needs one correct fix');assert(x.choices.every(c=>c.label&&c.feedback),x.id+' feedback missing');assert(x.choices.find(c=>c.correct).code,x.id+' fix missing');}
console.log('Jenkins: 4 decision exercises have distinct choices, feedback and one documented correction.');
