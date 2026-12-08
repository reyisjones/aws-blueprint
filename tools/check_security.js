#!/usr/bin/env node
/* Static source audit, excluding caches, license boilerplate and this detector's patterns. */
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.join(__dirname,'..');let inspected=0;
const patterns=[[/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/,'private key'],[/\bAKIA[0-9A-Z]{16}\b/,'AWS access key'],[/\bgh[pousr]_[A-Za-z0-9]{30,}/,'GitHub token'],[/\bxox[abp]-[A-Za-z0-9-]{10,}/,'Slack token']];
function walk(dir){for(const d of fs.readdirSync(dir,{withFileTypes:true})){if(['.git','.terraform','node_modules','__pycache__','_site','.checks'].includes(d.name))continue;const p=path.join(dir,d.name);if(d.isDirectory())walk(p);else if(/\.(js|cjs|py|sh|md|json|ya?ml|tf|html|css)$/.test(p)){const t=fs.readFileSync(p,'utf8');for(const [re,label] of patterns)assert(!re.test(t),path.relative(root,p)+' contains '+label);inspected++;}}}
walk(root);
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');assert(!/<script(?![^>]*\bsrc=)/i.test(html),'inline script');assert(html.includes("connect-src 'none'"),'network CSP');assert(!/(?:src|href)="https?:\/\//.test(html),'remote runtime asset');
const pins=JSON.parse(fs.readFileSync(path.join(root,'docs/action-pins.json'),'utf8'));
for(const f of ['.github/workflows/validate.yml','.github/workflows/deploy.yml','.github/workflows/pages.yml','samples/github-workflows/aws-infra.yml']){const t=fs.readFileSync(path.join(root,f),'utf8');for(const m of t.matchAll(/uses:\s+([\w./-]+)@([^\s]+)/g)){assert(/^[0-9a-f]{40}$/.test(m[2]),f+' unpinned action');assert.equal(pins[m[1]]?.sha,m[2],f+' unverified action pin');}assert(!/AWS_ACCESS_KEY_ID|AWS_SECRET_ACCESS_KEY/.test(t),'stored AWS keys');}
console.log(`Security: ${inspected} source files checked; no secret patterns, remote runtime assets, inline scripts or unverified action pins.`);
