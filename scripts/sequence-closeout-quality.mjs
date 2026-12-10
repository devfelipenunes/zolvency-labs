import {chromium} from 'playwright';
import {spawn} from 'node:child_process';
import {mkdir,writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const width=Number(process.env.ENTRY_WIDTH||390),mobile=width<720,network=process.env.ENTRY_NETWORK||'local',round=process.env.CLOSEOUT_ROUND||'visual',base='http://127.0.0.1:4405',out='artifacts/sequence-closeout/'+round;
await mkdir(out,{recursive:true});
const server=spawn(process.execPath,['node_modules/vite/bin/vite.js','preview','--host','127.0.0.1','--port','4405','--strictPort'],{stdio:'inherit'});
let browser;const rows=[],failures=[];
const flags='?hybrid=1&release-preview=candidate&v1-preview=candidate&transition-v2=sequence';
const candidate='&site-entry=adaptive&return-resident=candidate&release-adaptive=candidate&desktop-raster=candidate';
const typeBase='&site-entry=adaptive&return-resident=candidate&release-adaptive=candidate';
try{
 let up=false;for(let i=0;i<100;i++){try{if((await fetch(base)).ok){up=true;break;}}catch{}await new Promise(r=>setTimeout(r,250));}assert.ok(up);
 browser=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
 for(const variant of (round==='performance'?['reference','candidate','combined']:round==='visual'||round==='gpu'||round==='typography'?['reference','candidate']:['candidate'])){
  const context=await browser.newContext({viewport:{width,height:844},deviceScaleFactor:1,isMobile:mobile,hasTouch:mobile,reducedMotion:'no-preference'}),page=await context.newPage(),errors=[],failedRequests=[],losses=[];
  page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400&&r.url().startsWith(base))failedRequests.push({url:r.url(),status:r.status()});});
  const cdp=await context.newCDPSession(page);await cdp.send('Network.enable');if(network==='limited')await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:150,downloadThroughput:200000,uploadThroughput:100000,connectionType:'cellular3g'});
  await page.addInitScript(()=>{window.__closeout={contexts:[],lost:0,longTasks:[]};const get=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(type,...args){const c=get.call(this,type,...args);if(c&&/^webgl/.test(type)&&!window.__closeout.contexts.includes(c)){window.__closeout.contexts.push(c);this.addEventListener('webglcontextlost',()=>window.__closeout.lost++);}return c;};try{new PerformanceObserver(l=>window.__closeout.longTasks.push(...l.getEntries().map(e=>e.duration))).observe({type:'longtask',buffered:true});}catch{}});
  const snapshot=()=>page.evaluate(()=>{const s=document.querySelector('#stage'),g=document.querySelector('#gateway'),f=document.querySelector('.hybrid-facility'),d=s?.dataset??{},l=window.__closeout;return {ms:performance.now(),phase:g?.dataset.phase,live:g?.dataset.live,reading:f?.dataset.reading,dormant:d.dormant,renderer:d.renderer,progress:Number(d.progress),target:Number(d.targetProgress),frames:Number(d.renderCount),cpu:Number(d.cpuFrameMs),gpu:d.gpuMs===''?null:Number(d.gpuMs),calls:Number(d.drawCalls),triangles:Number(d.triangles),pixelRatio:Number(d.pixelRatio),geometry:Number(d.geometryCount),textures:Number(d.textureCount),assets:Number(d.assets),fence:d.gpuPreflight,phases:JSON.parse(d.preflightPhases??'{}'),textPreparation:JSON.parse(d.textPreparation??'{}'),naturalReadingRaster:d.naturalReadingRaster,smoothPerf:d.smoothPerf,cleanGraphics:d.cleanGraphics??'control',cleanGlassProxies:Number(d.cleanGlassProxies??0),contexts:l.contexts.length,activeContexts:l.contexts.filter(c=>!c.isContextLost()).length,lost:l.lost,longTasks:l.longTasks.slice(),entry:Number(g?.style.getPropertyValue('--entry-progress')),canvas:s?.querySelector('canvas')?{width:s.querySelector('canvas').width,height:s.querySelector('canvas').height}:null};});
  const stable=()=>page.waitForFunction(()=>{const s=document.querySelector('#stage');return document.querySelector('#gateway')?.dataset.live==='true'&&s?.dataset.renderer==='three'&&Math.abs(Number(s.dataset.progress)-Number(s.dataset.targetProgress))<.01;},null,{timeout:90000});
  try{
   await page.goto(base+'/'+flags+(round==='performance'?typeBase+'&type-polish=candidate&type-natural=candidate&smooth-perf='+(variant==='reference'?'control':'candidate')+'&clean-graphics='+(variant==='combined'?'candidate':'control'):round==='typography'?typeBase+'&type-polish='+(variant==='candidate'?'candidate&type-natural=candidate':'control'):(variant==='candidate'?candidate:'')),{waitUntil:'domcontentloaded'});
   await page.waitForFunction(()=>document.querySelector('#gateway')?.dataset.live==='true',null,{timeout:120000});
   const ready=await snapshot();if(round==='performance'){const actual=await page.locator('#stage').getAttribute('data-smooth-perf');assert.equal(actual,String(variant!=='reference'));if(variant==='combined')assert.equal(await page.locator('#stage').getAttribute('data-clean-graphics'),'candidate');}if(round==='typography'){const font=await page.evaluate(async()=>{await document.fonts.ready;return {family:getComputedStyle(document.querySelector('.hybrid-hero h1')).fontFamily,loaded:[...document.fonts].filter(f=>f.family.includes('ZolvencySpace')&&f.status==='loaded').map(f=>f.weight),polish:document.querySelector('#stage')?.dataset.typePolish};});assert.equal(font.polish,String(variant==='candidate'));if(variant==='candidate'){assert.match(font.family,/ZolvencySpace/);assert.ok(font.loaded.length>0);}console.log('TYPE_POLISH_FONT',JSON.stringify(font));}assert.equal(ready.fence,'fenced');assert.equal(ready.assets,10);assert.equal(ready.activeContexts,1);
   const samples=[];
   if(round==='transition'){
    for(const p of [.1,.3,.6,.95,.6,.3,.1]){
     const started=await page.evaluate(p=>{const g=document.querySelector('#gateway'),s=document.querySelector('#story'),top=g.getBoundingClientRect().top+scrollY,end=s.getBoundingClientRect().top+scrollY-innerHeight;const t=performance.now();scrollTo({top:top+(end-top)*p,behavior:'instant'});return t;},p);
     await page.waitForFunction(p=>Math.abs(Number(document.querySelector('#gateway').style.getPropertyValue('--entry-progress'))-p)<.05,p,{timeout:30000});await stable();
     const x=await snapshot();assert.equal(x.live,'true');assert.equal(x.reading,'false');assert.equal(x.activeContexts,1);samples.push({p,ms:x.ms-started,...x});
     if(p===.3||p===.95)await page.screenshot({path:out+'/'+variant+'-'+samples.length+'.png',timeout:120000});
    }
   }else{
    for(const index of [0,1,2,3,4,5,6,5,3,0]){
     const started=await page.locator('#story>.chapter').nth(index).evaluate(e=>{const t=performance.now();scrollTo({top:e.getBoundingClientRect().top+scrollY+40,behavior:'instant'});return t;});
     await page.waitForTimeout(100);await stable();const x=await snapshot();assert.equal(x.live,'true');assert.equal(x.reading,'false');assert.equal(x.activeContexts,1);samples.push({index,settleMs:x.ms-started,...x});
     if((round==='visual'||round==='typography'||round==='performance')&&samples.length<=7)await page.screenshot({path:out+'/'+variant+'-chapter-'+index+'.png',timeout:120000});
    }
   }
   assert.deepEqual(errors,[]);assert.deepEqual(failedRequests,[]);assert.equal((await snapshot()).lost,0);
   rows.push({variant,width,network,round,ready,samples,errors,failedRequests});console.log('CLOSEOUT_ROUND',JSON.stringify({variant,width,network,round,ready:{ms:ready.ms,phases:ready.phases,pixelRatio:ready.pixelRatio},samples:samples.map(({index,p,settleMs,ms,cpu,gpu,calls,triangles,pixelRatio,geometry,textures})=>({index,p,settleMs,ms,cpu,gpu,calls,triangles,pixelRatio,geometry,textures}))}));
  }catch(e){const report={variant,width,network,round,error:String(e),errors,failedRequests,last:await snapshot().catch(()=>null)};failures.push(report);console.log('CLOSEOUT_FAILURE',JSON.stringify(report));await page.screenshot({path:out+'/failure-'+variant+'.png',timeout:20000}).catch(()=>{});}finally{await context.close();await writeFile(out+'/report.json',JSON.stringify({rows,failures},null,2));}
 }
 assert.equal(failures.length,0,'closeout round failed');
}finally{await browser?.close();server.kill();}
