import {chromium} from 'playwright';
import {spawn} from 'node:child_process';
import {mkdir,writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const width=Number(process.env.ENTRY_WIDTH||390), network=process.env.ENTRY_NETWORK||'local', mobile=width<720;
const base='http://127.0.0.1:4398',out='artifacts/sequence-r6';
const root='/?hybrid=1&release-preview=candidate&v1-preview=candidate&transition-v2=sequence&site-entry=complete';
const variants=[['two','',2],['four','&asset-concurrency=candidate&asset-intent=candidate',3],...(mobile?[['combined','&asset-concurrency=candidate&asset-intent=candidate&type-overlap=candidate',3]]:[])];
const rows=[];await mkdir(out,{recursive:true});
const server=spawn(process.execPath,['node_modules/vite/bin/vite.js','preview','--host','127.0.0.1','--port','4398','--strictPort'],{stdio:'inherit'});
let browser;
const median=a=>{const s=a.filter(Number.isFinite).sort((a,b)=>a-b);return s.length?s[Math.floor(s.length/2)]:null;};
try{
 let up=false;for(let i=0;i<100;i++){try{if((await fetch(base)).ok){up=true;break;}}catch{}await new Promise(r=>setTimeout(r,250));}assert.ok(up);
 browser=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
 for(let rep=0;rep<3;rep++)for(let order=0;order<variants.length;order++){
  const [variant,flags,expected]=variants[(rep+order)%variants.length];
  const ctx=await browser.newContext({viewport:{width,height:844},deviceScaleFactor:1,isMobile:mobile,hasTouch:mobile,reducedMotion:'no-preference'});
  try{
   const page=await ctx.newPage(),cdp=await ctx.newCDPSession(page);
   await cdp.send('Network.enable');
   if(network==='limited')await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:150,downloadThroughput:200000,uploadThroughput:100000,connectionType:'cellular3g'});
   await page.addInitScript(()=>{
    window.__r2={first:null,contexts:[],longTasks:[]};
    if(new URLSearchParams(location.search).get('asset-concurrency')==='candidate')document.addEventListener('DOMContentLoaded',()=>{const style=document.createElement('style');style.textContent='@media(prefers-reduced-motion:no-preference){.hybrid-page[data-transition-v2="sequence"] .hybrid-portal{min-height:135svh;transition:--ready-mix 150ms ease-out}.hybrid-page[data-transition-v2="sequence"] .hybrid-portal[data-entry-start="true"]{transition:none}}';document.head.append(style);});
    const L=window.__r2,get=HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext=function(t,...args){const c=get.call(this,t,...args);if(c&&['webgl','webgl2','experimental-webgl'].includes(t)&&!L.contexts.includes(c))L.contexts.push(c);return c;};
    try{new PerformanceObserver(l=>L.longTasks.push(...l.getEntries().map(x=>x.duration))).observe({type:'longtask',buffered:true});}catch{}
    const tick=()=>{const s=document.querySelector('#stage');if(s&&!L.first)L.first=s;requestAnimationFrame(tick);};requestAnimationFrame(tick);
   });
   const errors=[];page.on('pageerror',e=>errors.push(e.message));
   for(const visit of (['two','four'].includes(variant)?['cold','repeat']:['cold'])){
    const row={width,network,rep,order,variant,visit};errors.length=0;
    try{
     await cdp.send('Network.setCacheDisabled',{cacheDisabled:false});
     row.step='navigation';if(visit==='repeat')await page.goto('about:blank',{waitUntil:'domcontentloaded'});await page.goto(base+root+flags,{waitUntil:'domcontentloaded',timeout:60000});
     assert.equal(await page.evaluate(()=>scrollY),0,'new homepage navigation must start at top');row.step='full-ready';
     await page.waitForFunction(()=>{const gate=document.querySelector('.full-entry-gate');return (!gate&&document.querySelector('#gateway')?.dataset.live==='true')||gate?.dataset.recovery==='timeout'||gate?.dataset.recovery==='failure';},null,{timeout:60000});
     const recovery=await page.locator('.full-entry-gate').getAttribute('data-recovery',{timeout:1000}).catch(()=>null);
     if(recovery){row.recovery=recovery;row.recoveryAt=await page.evaluate(()=>performance.now());await page.getByRole('button',{name:'Continue in reading mode',exact:true}).click();await page.locator('.full-entry-gate').waitFor({state:'detached',timeout:15000});await page.waitForFunction(()=>!document.querySelector('#stage'),null,{timeout:15000});row.readingFallback=true;throw Error('Full preparation did not finish within application deadline: '+recovery);}
     row.step='ready-evidence';
     Object.assign(row,await page.evaluate(()=>{
      const s=document.querySelector('#stage'),L=window.__r2,rs=performance.getEntriesByType('resource').filter(r=>r.name.includes('/models/'));
      return {unlockMs:performance.now(),compiled:Number(s.dataset.compiledViews),warmed:Number(s.dataset.warmedViews),fence:s.dataset.gpuPreflight,concurrency:Number(s.dataset.assetConcurrency),quantum:s.dataset.quantumVariant??'source',shared:s.dataset.sharedCorridor??'none',shaderPilot:s.dataset.shaderHoldPilot,assets:Number(s.dataset.assets),facility:s.dataset.facility,phases:JSON.parse(s.dataset.preflightPhases??'{}'),overlap:JSON.parse(s.dataset.typeOverlap??'null'),text:JSON.parse(s.dataset.textPreparation??'null'),bytes:rs.reduce((n,r)=>n+r.transferSize,0),resourceCount:rs.length,resources:rs.map(r=>({file:new URL(r.name).pathname,start:r.startTime,end:r.responseEnd,transfer:r.transferSize,encoded:r.encodedBodySize})),longTasks:L.longTasks,liveContexts:L.contexts.filter(c=>!c.isContextLost()).length,sameStage:L.first===s};
     }));
     assert.equal(row.concurrency,expected);assert.ok(row.compiled>0&&row.warmed>0&&row.fence==='fenced');assert.equal(row.liveContexts,1);assert.ok(row.sameStage);assert.equal(row.assets,10);
     row.step='entry';row.entryStart=await page.evaluate(()=>{const g=document.querySelector('#gateway'),s=document.querySelector('#story'),top=g.getBoundingClientRect().top+scrollY,end=s.getBoundingClientRect().top+scrollY-innerHeight;const t=performance.now();scrollTo({top:top+(end-top)*.35,behavior:'instant'});return t;});
     await page.waitForFunction(()=>document.querySelector('#gateway')?.dataset.live==='true'&&document.querySelector('#stage')?.dataset.renderer==='three'&&Number(document.querySelector('#stage').dataset.renderCount)>0,null,{timeout:20000});
     row.entryMs=await page.evaluate(t=>performance.now()-t,row.entryStart);row.step='reverse-scroll';
     assert.ok(await page.evaluate(()=>window.__r2.first===document.querySelector('#stage')));
     for(const p of [.8,.2,.8]){await page.evaluate(p=>{const g=document.querySelector('#gateway'),s=document.querySelector('#story'),top=g.getBoundingClientRect().top+scrollY,end=s.getBoundingClientRect().top+scrollY-innerHeight;scrollTo({top:top+(end-top)*p,behavior:'instant'});},p);await page.waitForFunction(p=>Math.abs(Number(document.querySelector('#gateway').style.getPropertyValue('--entry-progress'))-p)<.05,p,{timeout:20000});}
     if(rep===0&&visit==='cold'){await page.screenshot({path:out+'/'+variant+'.png',timeout:30000});for(const index of [0,5,6]){await page.locator('#story>.chapter').nth(index).evaluate(e=>scrollTo({top:e.getBoundingClientRect().top+scrollY+40,behavior:'instant'}));await page.waitForTimeout(900);await page.screenshot({path:out+'/'+variant+'-chapter-'+index+'.png',timeout:30000});}}
     row.step='disposal';await page.locator('#research').evaluate(e=>scrollTo({top:e.getBoundingClientRect().top+scrollY+4,behavior:'instant'}));await page.waitForFunction(()=>!document.querySelector('#stage'),null,{timeout:30000});
     row.disposed=true;row.step='done';assert.deepEqual(errors,[]);
    }catch(e){row.error=String(e);try{row.state=await page.evaluate(()=>({phase:document.querySelector('#gateway')?.dataset.phase,gate:document.querySelector('.full-entry-gate')?.dataset.phase,stage:{...document.querySelector('#stage')?.dataset}}));}catch{}}
    finally{row.errors=[...errors];rows.push(row);await writeFile(out+'/samples.json',JSON.stringify(rows,null,2));console.log('SEQUENCE_R6',JSON.stringify({...row,resources:undefined,state:undefined}));}
   }
  }finally{await ctx.close();}
 }
 const summary=variants.flatMap(([variant])=>['cold','repeat'].map(visit=>{const a=rows.filter(r=>r.variant===variant&&r.visit===visit),good=a.filter(r=>!r.error);return {variant,visit,n:a.length,passed:good.length,readySamples:a.filter(r=>Number.isFinite(r.unlockMs)).length,medianUnlock:median(a.map(r=>r.unlockMs)),fallbacks:a.filter(r=>r.readingFallback).length,medianEntry:median(good.map(r=>r.entryMs)),medianBytes:median(good.map(r=>r.bytes)),phases:Object.fromEntries([...new Set(good.flatMap(r=>Object.keys(r.phases)))].map(k=>[k,median(good.map(r=>r.phases[k]))]))};}).filter(x=>x.n));
 await writeFile(out+'/summary.json',JSON.stringify({width,network,summary,limitation:'Software Chromium; full gate; cold contexts start empty; repeat is new navigation in same context (not reload); cache hits are measured, not assumed. No physical GPU or production claims.'},null,2));console.log('SEQUENCE_R6_SUMMARY',JSON.stringify(summary));
 assert.equal(rows.length,3*(variants.length+2));assert.equal(rows.filter(r=>r.error).length,0);
}finally{await browser?.close();server.kill();}
