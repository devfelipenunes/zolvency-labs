import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
const width=Number(process.env.ENTRY_WIDTH||390),limited=process.env.ENTRY_NETWORK==='limited';
const out='artifacts/sequence-entry-latency', base='http://127.0.0.1:4397';
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const variants=['eager','full','eager-fast','full-fast'], rows=[];
await mkdir(out,{recursive:true});
const server=spawn(process.execPath,['node_modules/vite/bin/vite.js','preview','--host','127.0.0.1','--port','4397','--strictPort'],{stdio:'inherit'});
let browser;
try{
 let up=false;for(let i=0;i<100;i++){try{if((await fetch(base)).ok){up=true;break;}}catch{}await sleep(250);}assert.ok(up,'preview unavailable');
 browser=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
 // Balanced order, 4 variants x 2 visitor speeds x 3 repetitions per viewport/network.
 for(let repeat=0;repeat<3;repeat++)for(const delay of [350,3000])for(let j=0;j<4;j++){
  const variant=variants[(j+repeat+(delay===3000?2:0))%4], full=variant.startsWith('full'), fast=variant.endsWith('fast');
  const context=await browser.newContext({viewport:{width,height:844},deviceScaleFactor:1,isMobile:width<720,hasTouch:width<720,reducedMotion:'no-preference'});
  const page=await context.newPage(), errors=[], row={width,network:limited?'limited':'local',repeat,delay,variant};
  page.on('pageerror',e=>errors.push(e.message));
  try{
   const cdp=await context.newCDPSession(page);
   if(limited){await cdp.send('Network.enable');await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:150,downloadThroughput:200000,uploadThroughput:100000});}
   await page.addInitScript(({fast})=>{
    window.__entryLab={events:[],frames:[],contexts:[],last:{},first:null};
    const L=window.__entryLab, get=HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext=function(type,...args){const c=get.call(this,type,...args);if(c&&['webgl','webgl2','experimental-webgl'].includes(type)&&!L.contexts.includes(c))L.contexts.push(c);return c;};
    if(fast)document.addEventListener('DOMContentLoaded',()=>{const style=document.createElement('style');style.textContent='@media(prefers-reduced-motion:no-preference){.hybrid-page[data-transition-v2="sequence"] .hybrid-portal{min-height:135svh;transition:--ready-mix 150ms ease-out}.hybrid-page[data-transition-v2="sequence"] .hybrid-portal[data-entry-start="true"]{transition:none}}';document.head.append(style);});
    let prev=0;const tick=t=>{if(prev&&L.intent!==undefined&&t-L.intent<5000)L.frames.push(t-prev);prev=t;
     const s=document.querySelector('#stage'),g=document.querySelector('#gateway'),h=document.querySelector('.hybrid-hero');
     if(s&&!L.first)L.first=s;
     const state={hero:!!h,gate:!!document.querySelector('.full-entry-gate'),phase:g?.dataset.phase,live:g?.dataset.live,render:s?.dataset.renderCount,dormant:s?.dataset.dormant};
     for(const k of ['hero','gate','phase','live','dormant'])if(state[k]!==L.last[k])L.events.push({t,k,v:state[k]});
     L.last=state;requestAnimationFrame(tick);
    };requestAnimationFrame(tick);
   },{fast});
   await page.goto(base+(full?'/?site-entry=complete':'/'),{waitUntil:'domcontentloaded',timeout:60000});
   await page.locator('.hybrid-hero h1').waitFor({state:'attached',timeout:30000});
   assert.equal(await page.locator('.hybrid-page').getAttribute('data-transition-v2'),'sequence');
   if(full){assert.equal(await page.locator('.hybrid-page').getAttribute('data-full-entry'),'complete');}
   await sleep(delay);
   row.intent=await page.evaluate(()=>{window.__entryLab.intent=performance.now();return window.__entryLab.intent;});
   if(full&&await page.locator('.full-entry-gate').count()){
    await page.mouse.wheel(0,800);
    await page.keyboard.press('End');
    row.lockedScroll=await page.evaluate(()=>scrollY);
    if(await page.locator('.full-entry-gate').count())assert.equal(row.lockedScroll,0,'loader leaked scroll');
    row.step='full-ready';await page.waitForFunction(()=>{const g=document.querySelector('.full-entry-gate');return !g||['timeout','failure'].includes(g.dataset.recovery);},null,{timeout:60000});
    const recovery=await page.evaluate(()=>document.querySelector('.full-entry-gate')?.dataset.recovery??null);
    if(recovery){row.recovery=recovery;row.recoveryAt=await page.evaluate(()=>performance.now());await page.getByRole('button',{name:'Continue in reading mode',exact:true}).click();await page.locator('.full-entry-gate').waitFor({state:'detached',timeout:15000});await page.waitForFunction(()=>!document.querySelector('#stage'),null,{timeout:15000});row.readingFallback=true;throw Error('Application loading deadline: '+recovery);}
   }
   row.unlocked=await page.evaluate(()=>performance.now());
   if(full)assert.equal(await page.locator('#gateway').getAttribute('data-phase'),'ready','full loader released before ready');
   const pos=await page.evaluate(()=>{const g=document.querySelector('#gateway'),s=document.querySelector('#story');const top=g.getBoundingClientRect().top+scrollY,end=s.getBoundingClientRect().top+scrollY-innerHeight;return {top,end,span:end-top};});
   row.span=pos.span;
   row.step='entry';row.entryStart=await page.evaluate(y=>{const L=window.__entryLab;L.entry=performance.now();scrollTo({top:y,behavior:'instant'});return L.entry;},Math.round(pos.top+pos.span*.35));
   try{await page.waitForFunction(()=>{const g=document.querySelector('#gateway'),s=document.querySelector('#stage');return g?.dataset.live==='true'&&s?.dataset.renderer==='three'&&Number(s.dataset.renderCount)>0;},null,{timeout:45000});row.liveAt=await page.evaluate(()=>performance.now());}catch{row.liveAt=null;}
   if(row.liveAt!==null){
    row.entryWait=row.liveAt-row.entryStart;row.totalWait=row.liveAt-row.intent;row.step='reveal';await page.waitForFunction(()=>Number(getComputedStyle(document.querySelector('#gateway')).getPropertyValue('--ready-mix'))>=.99,null,{timeout:20000});
    row.revealAt=await page.evaluate(()=>performance.now());
    row.step='reverse-scroll';for(const f of [.85,.25,.85]){await page.evaluate(y=>scrollTo({top:y,behavior:'instant'}),Math.round(pos.top+pos.span*f));await page.waitForFunction(f=>Math.abs(Number(document.querySelector('#gateway').style.getPropertyValue('--entry-progress'))-f)<.04,f,{timeout:20000});}
   }
   Object.assign(row,await page.evaluate(()=>{const L=window.__entryLab,s=document.querySelector('#stage'),g=document.querySelector('#gateway'),frames=[...L.frames].sort((a,b)=>a-b),resources=performance.getEntriesByType('resource').filter(r=>r.name.includes('/models/'));return {events:L.events,frameP95:frames.length?frames[Math.floor(.95*(frames.length-1))]:null,frameGaps:frames.filter(t=>t>50).length,liveContexts:L.contexts.filter(c=>!c.isContextLost()).length,sameStage:!!s&&s===L.first,modelRequests:resources.length,modelBytes:resources.reduce((a,r)=>a+r.transferSize,0),phase:g?.dataset.phase,status:g?.querySelector('[role=status]')?.textContent,renderer:s?.dataset.renderer};}));
   row.entryWait=row.liveAt===null?null:row.liveAt-row.entryStart;row.totalWait=row.liveAt===null?null:row.liveAt-row.intent;
   if(full){assert.ok(row.liveAt!==null,'full entry did not produce live 3D');assert.ok(row.sameStage&&row.liveContexts===1,'resident Stage not preserved');}
   if(repeat===2&&delay===350&&row.liveAt!==null)await page.screenshot({path:out+'/'+variant+'.png',timeout:30000});
   if(row.liveAt!==null){row.step='disposal';await page.locator('#research').evaluate(e=>scrollTo({top:e.getBoundingClientRect().top+scrollY+4,behavior:'instant'}));await page.waitForFunction(()=>!document.querySelector('#stage'),null,{timeout:20000});row.disposed=true;row.step='done';}
   assert.deepEqual(errors,[]);
  }catch(e){row.error=String(e);try{row.last=await page.evaluate(()=>({events:window.__entryLab?.events,status:document.querySelector('#gateway')?.dataset.phase,gate:document.querySelector('.full-entry-gate')?.dataset.phase}));}catch{}}
  finally{row.errors=errors;rows.push(row);await writeFile(out+'/trials.json',JSON.stringify(rows,null,2));console.log('ENTRY_LAB',JSON.stringify({...row,events:undefined,last:undefined}));await context.close();}
 }
 const median=a=>{const b=a.filter(Number.isFinite).sort((x,y)=>x-y);return b.length?b[Math.floor(b.length/2)]:null;};
 const summary=variants.flatMap(variant=>[350,3000].map(delay=>{const r=rows.filter(x=>x.variant===variant&&x.delay===delay);return {variant,delay,n:r.length,errors:r.filter(x=>x.error).length,live:r.filter(x=>Number.isFinite(x.liveAt)).length,medianEntryWait:median(r.map(x=>x.entryWait)),medianTotalWait:median(r.map(x=>x.totalWait)),medianNavigationToReveal:median(r.map(x=>x.revealAt)),medianFrameP95:median(r.map(x=>x.frameP95)),medianSpan:median(r.map(x=>x.span))};}));
 await writeFile(out+'/summary.json',JSON.stringify({width,limited,summary,limitations:'Software Chromium; simulated network, DOM and renderer submission only; fast CSS is injected experiment, not production patch. No hardware FPS or display scanout claims.'},null,2));
 console.log('ENTRY_SUMMARY',JSON.stringify(summary));
 assert.equal(rows.length,24);assert.equal(rows.filter(x=>x.error).length,0,'trial errors; inspect artifact');
}finally{await browser?.close();server.kill();}
