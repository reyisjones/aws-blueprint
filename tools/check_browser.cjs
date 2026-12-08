/* Optional browser acceptance check. Install Playwright separately, never in the site runtime. */
const fs=require('node:fs'),http=require('node:http'),path=require('node:path'),assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const ROOT=path.resolve(__dirname,'..');const OUT=process.env.SCREENSHOT_DIR||path.join(ROOT,'.checks');
(async()=>{
 fs.mkdirSync(OUT,{recursive:true});
 const server=http.createServer((req,res)=>{const rel=decodeURIComponent(req.url.split('?')[0]).replace(/^\//,'')||'index.html',f=path.resolve(ROOT,rel);if(!f.startsWith(ROOT+path.sep)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){res.writeHead(404);res.end();return}const ext=path.extname(f);res.setHeader('Content-Type',({'.html':'text/html','.js':'application/javascript','.css':'text/css','.woff2':'font/woff2'})[ext]||'text/plain');res.end(fs.readFileSync(f))});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const browser=await chromium.launch({headless:true,...(process.env.BROWSER_EXECUTABLE?{executablePath:process.env.BROWSER_EXECUTABLE}:{})});
 let page;const errors=[],external=[];let visited=0;
 try {
 const context=await browser.newContext({viewport:{width:1440,height:1000},locale:'en-US'});page=await context.newPage();
 page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});page.on('request',r=>{if(/^https?:/.test(r.url())&&!r.url().startsWith('http://127.0.0.1:'))external.push(r.url())});
 const disk='file://'+path.join(ROOT,'index.html');await page.goto(disk);await page.locator('h1').waitFor();await page.evaluate(()=>document.fonts.ready);
 const lessons=await page.evaluate(()=>AWSL.flatLessons().map(l=>({id:l.id,count:AWSL.lessons[l.id].steps.length})));
 assert.equal(lessons.length,36);
 async function route(hash){await page.evaluate(h=>{location.hash=h},hash);await page.waitForTimeout(12);visited++;}
 for(const width of [1440,375])for(const lang of ['en','es'])for(const theme of ['light','dark']){
  await page.setViewportSize({width,height:1000});await page.evaluate(({lang,theme})=>{AWSL.setLang(lang);document.documentElement.dataset.theme=theme;location.hash='#/'}, {lang,theme});await page.reload();await page.locator('h1').waitFor();
  // Theme is persisted through the real control.
  if(await page.evaluate(()=>document.documentElement.dataset.theme)!==theme)await page.locator('#themeBtn').click();
  for(const L of lessons){const indices=width===1440&&lang==='en'&&theme==='light'?Array.from({length:L.count},(_,i)=>i+1):[1,L.count];
   for(const n of indices){await route('#/'+L.id+'/'+n);await page.waitForFunction(({id,n})=>document.querySelector('#sheetNo')?.textContent===`${n} / ${AWSL.lessons[id].steps.length}`&&document.querySelector('h1')?.textContent===AWSL.L(id).title,{id:L.id,n});assert.equal(await page.locator('#diagram .node').count(),6);assert(!(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1)),`overflow ${width}/${lang}/${theme}/${L.id}/${n}`);}
  }
  for(const h of ['#/playground','#/practice','#/cheatsheets','#/legal']){await route(h);assert(await page.locator('h1').count());assert(!(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1)),`overflow ${h}/${width}/${lang}/${theme}`)}
  if(width===375&&lang==='es'&&theme==='dark'){await route('#/static-website/3');await page.waitForTimeout(280);await page.screenshot({path:path.join(OUT,'aws-blueprint-mobile.png'),fullPage:true});}
 }
 await page.setViewportSize({width:1440,height:1000});await page.evaluate(()=>{AWSL.setLang('en');localStorage.setItem('awsl.theme','"light"')});await page.reload();await route('#/');await page.waitForTimeout(280);await page.screenshot({path:path.join(OUT,'aws-blueprint-home.png'),fullPage:true});
 await route('#/static-website/3');await page.waitForTimeout(280);await page.screenshot({path:path.join(OUT,'aws-blueprint-lesson.png'),fullPage:true});
 await page.locator("#nextBtn").focus();await page.keyboard.press("Space");await page.waitForFunction(()=>location.hash==="#/static-website/4");
 // Search is keyboard-operable, traps focus and returns it on Escape.
 await page.locator('#searchBtn').click();await page.locator('#searchInput').fill('OIDC');assert((await page.locator('#searchResults li').count())>0);await page.keyboard.press('Tab');assert.equal(await page.locator('#searchInput').evaluate(e=>e===document.activeElement),true);await page.keyboard.press('Escape');assert(await page.locator('#search').isHidden());
 await page.locator('#menuBtn').click();await page.keyboard.press('Escape');assert.equal(await page.locator('#menuBtn').getAttribute('aria-expanded'),'false');
 await route('#/playground');const templates=await page.evaluate(()=>AWSL.pipelineTemplates.map(t=>t.id));for(const id of templates){await page.locator('#tplSel').selectOption(id);await page.waitForTimeout(280);assert((await page.locator('#pgDiagram .node').count())>0,id)}
 const gate='name: test\non: [push]\njobs:\n  build:\n    runs-on: ubuntu-latest\n    steps: [{run: echo build}]\n  approve:\n    needs: build\n    environment: production\n    runs-on: ubuntu-latest\n    steps: [{run: echo approve}]\n  deploy:\n    needs: approve\n    runs-on: ubuntu-latest\n    steps: [{run: echo deploy}]\n';
 await page.locator('#code').fill(gate);await page.waitForTimeout(350);await page.locator('#runBtn').click();await page.locator('#gateBar').waitFor({state:'visible',timeout:15000});await page.locator('#approveBtn').click();await page.waitForFunction(()=>document.querySelector('#runStatus').textContent.startsWith('Succeeded'),null,{timeout:20000});
 await page.locator('#failSel').selectOption('build');await page.locator('#runBtn').click();await page.waitForFunction(()=>document.querySelector('#runStatus').textContent.startsWith('Failed'),null,{timeout:15000});assert((await page.locator('#pgDiagram .st-skip').count())>=1);
 const exercises=await page.evaluate(()=>AWSL.practice.filter(x=>x.type!=='decision').map(x=>({id:x.id,solution:x.solution})));
 for(const x of exercises){await route('#/practice/'+x.id);await page.locator('#pxCode').fill(x.solution);await page.waitForTimeout(350);assert(await page.locator('#pxDone').isVisible(),x.id+' not solved')}
 const decisions=await page.evaluate(()=>AWSL.practice.filter(x=>x.type==='decision').map(x=>({id:x.id,correct:x.choices.findIndex(c=>c.correct),wrong:x.choices.findIndex(c=>!c.correct)})));
 for(const width of [1440,375])for(const lang of ['en','es']) {
  await page.setViewportSize({width,height:1000});await page.evaluate(l=>AWSL.setLang(l),lang);
  for(const x of decisions) {
   await route('#/practice/'+x.id);await page.locator('#jenkinsReset').click();
   await page.locator('input[name="fix"][value="'+x.wrong+'"]').check();await page.locator('#jenkinsAnswer button').click();assert(await page.locator('#pxDone').isHidden(),x.id+' wrong choice solved');
   assert((await page.locator('#jenkinsFeedback').innerText()).length>10);
   await page.locator('input[name="fix"][value="'+x.correct+'"]').check();await page.locator('#jenkinsAnswer button').click();assert(await page.locator('#pxDone').isVisible(),x.id+' correct choice not solved');
   assert.equal(await page.locator('#jenkinsDiagram .node').count(),6);
   await page.reload();await page.locator('#pxDone').waitFor({state:'visible'});
   assert(!(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1)),'Jenkins exercise overflow '+width+'/'+lang+'/'+x.id);
  }
 }
 await page.setViewportSize({width:1440,height:1000});await page.evaluate(()=>AWSL.setLang('en'));
 for(const id of await page.evaluate(()=>AWSL.cheatsheets.map(x=>x.id))){await route('#/cheatsheets/'+id);assert(await page.locator('#csTitle').innerText())}
 await page.emulateMedia({reducedMotion:'reduce'});await route('#/static-website/3');assert.equal(await page.locator('#diagram animateMotion').count(),0,'reduced-motion SVG traffic');
 // A literal HTML-looking job name must be rendered as text.
 await route('#/playground');await page.locator('#code').fill('on: [push]\njobs:\n  "<img src=x onerror=alert(1)>":\n    runs-on: ubuntu-latest\n    steps: [{run: echo safe}]\n');await page.waitForTimeout(350);assert.equal(await page.locator('#view img').count(),0);
 // Unavailable storage must not crash the offline course.
 const blocked=await context.newPage();blocked.on('pageerror',e=>errors.push('storage: '+e.message));await blocked.addInitScript(()=>{Object.defineProperty(window,'localStorage',{get(){throw new DOMException('Unavailable','SecurityError')}})});await blocked.goto(disk);assert(await blocked.locator('h1').innerText());await blocked.close();
 // Check localhost separately from file://.
 const hosted='http://127.0.0.1:'+server.address().port+'/';for(const h of ['#/','#/aws-hierarchy/1','#/playground','#/practice/gh-wait','#/cheatsheets/oidc','#/legal']){await page.goto(hosted+h);await page.locator('h1').waitFor()}
 assert.deepEqual(external,[],'unexpected offsite requests');assert.deepEqual(errors,[],'browser errors');console.log(`Browser: ${visited} route checks; 36 lessons, both languages/themes at 1440px/375px, simulator approval/failure, 10 graph solutions, 4 Jenkins scenarios, 10 sheets, focus, reduced motion, storage denial, injection and file/HTTP modes passed.`);
 } finally {await browser.close();await new Promise(r=>server.close(r));}
})().catch(e=>{console.error(e);process.exitCode=1});
