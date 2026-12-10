import {chromium} from 'playwright';import {spawn} from 'node:child_process';import {mkdir,writeFile} from 'node:fs/promises';import assert from 'node:assert/strict';
const out='artifacts/v1-editorial',base='http://127.0.0.1:4286';await mkdir(out,{recursive:true});const server=spawn('npm',['run','preview','--','--host','127.0.0.1','--port','4286','--strictPort'],{stdio:'inherit'});let browser;
try{let ready=false;for(let i=0;i<80;i++){try{if((await fetch(base)).ok){ready=true;break;}}catch{}await new Promise(r=>setTimeout(r,250));}assert.ok(ready);browser=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1,reducedMotion:'no-preference'}),page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
await page.route('**/models/facility/hangar-low.glb',async route=>{await new Promise(r=>setTimeout(r,750));await route.continue();});
await page.goto(base+'/?hybrid=1&release-preview=candidate&v1-preview=candidate&transition-v2=control',{waitUntil:'domcontentloaded'});await page.getByRole('heading',{level:1}).waitFor();assert.equal(await page.locator('.hybrid-page').count(),1,'explicit control must mount the hybrid experience');assert.equal(await page.evaluate(()=>new URLSearchParams(location.search).get('v1-preview')),'candidate');
const y=await page.evaluate(()=>{const p=document.getElementById('gateway').offsetTop,s=document.getElementById('story').getBoundingClientRect().top+scrollY;return Math.round(p+(s-innerHeight-p)*.4);});
await page.evaluate(y=>scrollTo({top:y,behavior:'instant'}),y);await page.waitForFunction(()=>Math.abs(Number(document.getElementById('gateway').style.getPropertyValue('--entry-progress'))-.4)<.025);
assert.equal(await page.locator('.hybrid-page').getAttribute('data-entry-seam'),'candidate');assert.equal(await page.locator('#gateway').getAttribute('data-live'),'false');
await page.evaluate(()=>{window.__seam={rows:[],stop:false};const sample=t=>{const p=document.getElementById('gateway'),h=p.querySelector('.hybrid-portal-heading'),s=document.getElementById('stage'),style=getComputedStyle(h),m=new DOMMatrixReadOnly(style.transform==='none'?undefined:style.transform);window.__seam.rows.push({t,live:p.dataset.live,phase:p.dataset.phase,entry:Number(p.style.getPropertyValue('--entry-progress')),copy:Number(p.style.getPropertyValue('--entry-copy')),mix:Number(getComputedStyle(p).getPropertyValue('--ready-mix')),opacity:Number(style.opacity),translation:m.f,scale:m.a,stageVisible:!!s&&getComputedStyle(s).visibility==='visible',poster:!!p.querySelector('img')?.naturalWidth});if(!window.__seam.stop)requestAnimationFrame(sample);};requestAnimationFrame(sample);});
await page.waitForFunction(()=>document.getElementById('gateway').querySelector('img').naturalWidth>0);await page.screenshot({path:out+'/entry-live-before.png',timeout:120000});
await page.waitForFunction(()=>document.getElementById('gateway').dataset.live==='true',null,{timeout:100000});
await page.waitForFunction(()=>Number(getComputedStyle(document.getElementById('gateway')).getPropertyValue('--ready-mix'))>.99);
assert.equal(await page.locator('#stage').getAttribute('data-shared-corridor'),'reused-source');
const rows=await page.evaluate(()=>{window.__seam.stop=true;return window.__seam.rows;});await writeFile(out+'/entry-live-seam.json',JSON.stringify({rows,errors,limitation:'Live Chromium SwiftShader, fixed mid-entry scroll coordinate, DOM and submitted frame evidence rather than physical display scanout.'},null,2));
assert.ok(rows.some(r=>r.live==='false'&&r.poster));const live=rows.filter(r=>r.live==='true');assert.ok(live.length>=2);assert.ok(live.some(r=>r.mix>0&&r.mix<.99),'actual intermediate readiness frame required');for(const row of live){const reveal=row.mix*(1-row.copy);assert.ok(Math.abs(row.translation+24*reveal)<.15&&Math.abs(row.scale-(1+.035*reveal))<.002);assert.ok(row.stageVisible&&row.poster);assert.ok(Math.abs(row.entry-.4)<.025);}assert.deepEqual(errors,[]);
await page.screenshot({path:out+'/entry-live-after.png',timeout:120000});console.log('CI_ENTRY_LIVE_SEAM',JSON.stringify({samples:rows.length,live:live.length,intermediate:live.filter(r=>r.mix>0&&r.mix<.99).length}));await context.close();

// Compare opt-in variants against the same built distribution and native scroll.
const v2Rows=[];
for(const width of [390,1280])for(const mode of ['sequence']){
 const ctx=await browser.newContext({viewport:{width,height:844},reducedMotion:'no-preference',deviceScaleFactor:1}),p=await ctx.newPage(),errs=[];
 p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(()=>{window.__v2Contexts=[];const get=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(type,...args){const c=get.call(this,type,...args);if(c&&['webgl','webgl2','experimental-webgl'].includes(type)&&!window.__v2Contexts.includes(c))window.__v2Contexts.push(c);return c;};});
 try{
  const started=Date.now();
  await p.goto(base+'/',{waitUntil:'domcontentloaded'});
  await p.getByRole('heading',{level:1}).waitFor();
  assert.equal(await p.locator('.hybrid-page').getAttribute('data-transition-v2'),mode);
  const coordinate=await p.evaluate(()=>{const g=document.querySelector('#gateway'),s=document.querySelector('#story');return {top:g.getBoundingClientRect().top+scrollY,end:s.getBoundingClientRect().top+scrollY-innerHeight};});
  const scroll=async fraction=>{const y=Math.round(coordinate.top+(coordinate.end-coordinate.top)*fraction);await p.evaluate(y=>scrollTo({top:y,behavior:'instant'}),y);await p.waitForFunction(f=>Math.abs(Number(document.querySelector('#gateway').style.getPropertyValue('--entry-progress'))-f)<.03,fraction);};
  await p.waitForFunction(()=>document.querySelector('.hybrid-page').dataset.v2Resident==='true'&&document.querySelector('#stage')?.dataset.dormant==='true',null,{timeout:100000});
  const hero=await p.evaluate(()=>({scrollY,stage:!!document.querySelector('#stage'),frames:Number(document.querySelector('#stage').dataset.renderCount),requests:performance.getEntriesByType('resource').filter(r=>r.name.includes('/models/')).length}));assert.equal(hero.scrollY,0);await p.waitForTimeout(1200);assert.equal(Number(await p.locator('#stage').getAttribute('data-render-count')),hero.frames,'idle hero must not render');await p.evaluate(()=>window.__heroStage=document.querySelector('#stage'));
  await scroll(.25);await p.waitForFunction(()=>document.querySelector('#gateway').dataset.live==='true',null,{timeout:100000});
  const readyMs=Date.now()-started;
  await p.evaluate(()=>{window.__v2Stage=document.querySelector('#stage');if(window.__v2Stage!==window.__heroStage)throw Error('stage replaced at entry');});
  const samples=[];
  for(const fraction of [.25,.5,.85,.5,.25]){
   await scroll(fraction);await p.waitForTimeout(450);
   const row=await p.evaluate(()=>{const g=document.querySelector('#gateway'),s=document.querySelector('#stage'),r=g.getBoundingClientRect();return {entry:Number(g.style.getPropertyValue('--entry-progress')),aperture:Number(g.style.getPropertyValue('--v2-aperture')),copy:Number(g.style.getPropertyValue('--entry-copy')),sameStage:s===window.__v2Stage,renderer:s?.dataset.renderer,rendered:Number(s?.dataset.progress),visible:!!s&&getComputedStyle(s).visibility==='visible',contexts:window.__v2Contexts.filter(c=>!c.isContextLost()).length,viewportCovered:r.bottom>=innerHeight-3&&r.top<=3};});
   assert.ok(row.sameStage&&row.visible&&row.renderer==='three'&&row.contexts===1&&row.viewportCovered);samples.push(row);
   if(samples.length===2||samples.length===3)await p.screenshot({path:out+'/v2-'+width+'-'+mode+'-'+samples.length+'.png',timeout:120000});
  }
  assert.ok(Math.abs(samples[0].entry-samples[4].entry)<.03);
  assert.deepEqual(errs,[]);
  await p.locator('#research').evaluate(e=>scrollTo({top:e.getBoundingClientRect().top+scrollY+4,behavior:'instant'}));await p.waitForFunction(()=>{const s=document.querySelector('#stage');return document.querySelector('.hybrid-page').dataset.returnResident==='true'?s?.dataset.dormant==='true':!s;},null,{timeout:20000});const retained=await p.locator('.hybrid-page').getAttribute('data-return-resident')==='true';if(retained){const count=Number(await p.locator('#stage').getAttribute('data-render-count'));await p.waitForTimeout(1200);assert.equal(Number(await p.locator('#stage').getAttribute('data-render-count')),count,'resident research stage must not render');assert.equal(await p.evaluate(()=>window.__v2Contexts.filter(c=>!c.isContextLost()).length),1);await scroll(.25);await p.waitForFunction(()=>document.querySelector('#gateway')?.dataset.copyVisible!=='false');await p.locator('#gateway .hybrid-secondary').click({timeout:30000});await p.waitForFunction(()=>!document.querySelector('#stage')&&window.__v2Contexts.every(c=>c.isContextLost()),null,{timeout:20000});}
  v2Rows.push({width,mode,readyMs,hero,samples,retainedAtResearch:retained,disposedAfterReading:true,errors:errs});
  await writeFile(out+'/transition-v2-comparison.json',JSON.stringify({rows:v2Rows,limitation:'Selected sequence default URL, software Chromium; DOM/renderer evidence and still screenshots, not physical FPS or display scanout.'},null,2));
 }finally{await ctx.close();}
}
}finally{await browser?.close();server.kill();}
