import {chromium} from 'playwright';import {spawn} from 'node:child_process';import {mkdir,writeFile} from 'node:fs/promises';import assert from 'node:assert/strict';
const base='http://127.0.0.1:4265',out='artifacts/staged-preflight',variant=process.env.PREVIEW_VARIANT??'candidate';await mkdir(out,{recursive:true});
const server=spawn('npm',['run','preview','--','--host','127.0.0.1','--port','4265','--strictPort'],{stdio:'inherit'});let browser;
try{let up=false;for(let i=0;i<80;i++){try{if((await fetch(base)).ok){up=true;break;}}catch{}await new Promise(r=>setTimeout(r,250));}assert.ok(up);browser=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
const context=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true,reducedMotion:'no-preference'}),page=await context.newPage(),cdp=await context.newCDPSession(page),errors=[];page.on('pageerror',e=>errors.push(e.message));await cdp.send('Network.enable');await cdp.send('Network.setCacheDisabled',{cacheDisabled:true});await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:180,downloadThroughput:200000,uploadThroughput:100000,connectionType:'cellular3g'});
const flags='&quantum-variant=meshopt'+(variant==='candidate'?'&origin-preflight=candidate&origin-live=candidate&staged-preflight=candidate':'');
// Deliberate delayed quantum response to test the safety window, not a representative speed benchmark.
await page.route(/\/models\/derived\/quantum-[a-f0-9]{64}\.glb$/,async route=>{await new Promise(r=>setTimeout(r,15000));await route.continue();});
await page.goto(base+'/?hybrid=1&hybrid-intent-prefetch=control&resource-memory=candidate'+flags,{waitUntil:'domcontentloaded'});await page.getByRole('heading',{level:1}).waitFor();
const b=await page.evaluate(()=>{const y=e=>Math.round(e.getBoundingClientRect().top+scrollY);return {portal:y(document.getElementById('gateway')),story:y(document.getElementById('story')),chapters:[...document.querySelectorAll('#story>.chapter')].map(y)};});
const go=async y=>{await page.evaluate(y=>scrollTo({top:y,behavior:'instant'}),y);await page.waitForFunction(y=>Math.abs(scrollY-y)<3,y);await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));};
const state=()=>page.evaluate(()=>{const s=document.querySelector('#stage'),f=document.querySelector('.hybrid-facility'),p=document.querySelector('#gateway');return {y:scrollY,phase:p.dataset.phase,live:p.dataset.live,reading:f.dataset.reading,preview:f.dataset.entryPreview,captured:s?.dataset.originPreview??null,interactive:s?.dataset.originInteractive??null,earlyStage:s?.dataset.earlyInteractiveStage??null,securityPreflight:JSON.parse(s?.dataset.securityPreflight??'null'),reusedTextures:Number(s?.dataset.preflightReusedTextures??0),memoryHighWater:JSON.parse(s?.dataset.resourceHighWater??'null'),target:Number(s?.dataset.targetProgress),rendered:Number(s?.dataset.originInteractiveProgress),renderCount:Number(s?.dataset.renderCount??0),visibility:s?getComputedStyle(s).visibility:null,poster:f.style.getPropertyValue('--origin-preview'),quantum:s?.dataset.quantumVariant??null};});
const rows=[];await go(b.portal);
if(variant==='candidate'){
 await go(b.story-220);
 await page.waitForFunction(()=>document.querySelector('#stage')?.dataset.originInteractive==='true'||document.querySelector('#gateway')?.dataset.phase==='ready',null,{timeout:60000});
 const first=await state();rows.push({step:'interactive',...first});assert.equal(first.interactive,'true');assert.equal(first.live,'false');assert.equal(first.reading,'true');assert.equal(first.visibility,'visible');assert.ok(first.rendered>=0&&first.rendered<=.035);
 await go(b.story-120);await page.waitForFunction(()=>{const s=document.querySelector('#stage');return s?.dataset.originInteractive==='true'&&Math.abs(Number(s.dataset.originInteractiveProgress)-Number(s.dataset.targetProgress))<.00001;});
 const second=await state();rows.push({step:'native-motion',...second});assert.notEqual(second.rendered,first.rendered);assert.ok(second.renderCount>first.renderCount);await page.screenshot({path:out+'/early.png',timeout:30000});
}
await go(b.chapters[4]+100);const far=await state();rows.push({step:'forward',...far});assert.equal(far.preview,'false','origin poster cannot appear in later chapter');if(far.reading==='true'){assert.equal(far.visibility,'hidden');assert.notEqual(far.interactive,'true');}
await go(b.chapters[0]+40);const back=await state();rows.push({step:'reverse',...back});if(back.reading==='true'&&back.target>.035)assert.equal(back.visibility,'hidden');
if(variant==='candidate'){
 const y=b.chapters[3]+Math.round((b.chapters[4]-b.chapters[3])*(.625-.51)/(.65-.51));
 await go(y);
 await page.waitForFunction(()=>document.querySelector('#stage')?.dataset.earlyInteractiveStage==='security'||document.querySelector('#gateway')?.dataset.phase==='ready',null,{timeout:60000});
 const security=await state();rows.push({step:'security',...security});assert.equal(security.earlyStage,'security');assert.equal(security.live,'false');assert.equal(security.visibility,'visible');assert.ok(security.securityPreflight?.fenced);assert.ok(security.rendered>=.60&&security.rendered<=.64);
 await page.screenshot({path:out+'/security.png',timeout:30000});
 await go(b.chapters[5]+100);const unsafe=await state();rows.push({step:'unready-quantum',...unsafe});if(unsafe.reading==='true')assert.equal(unsafe.visibility,'hidden');
}
await go(b.portal);await page.waitForFunction(()=>document.querySelector('#gateway')?.dataset.phase==='ready',null,{timeout:90000});await page.waitForFunction(()=>document.querySelector('#gateway')?.dataset.live==='true',null,{timeout:30000});const ready=await state();rows.push({step:'full-ready',...ready});assert.equal(ready.quantum,'meshopt');assert.ok(ready.memoryHighWater?.geometryBytes>0);if(variant==='candidate')assert.ok(ready.reusedTextures>0);assert.equal(ready.reading,'false');await page.screenshot({path:out+'/ready.png',timeout:120000});
await page.getByRole('button',{name:'Use reading mode',exact:true}).click();await page.waitForFunction(()=>!document.querySelector('#stage'));const cleaned=await state();rows.push({step:'reading-cleanup',...cleaned});assert.equal(cleaned.poster,'');assert.deepEqual(errors,[]);await writeFile(out+'/report.json',JSON.stringify({variant,rows,errors},null,2));console.log('STAGED_PREFLIGHT',JSON.stringify({variant,rows,errors}));await context.close();
}finally{await browser?.close();server.kill();}
