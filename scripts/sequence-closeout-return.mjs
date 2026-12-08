import {chromium} from 'playwright';
import {spawn} from 'node:child_process';
import {mkdir,writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const width=Number(process.env.ENTRY_WIDTH||390),mobile=width<720,network=process.env.ENTRY_NETWORK||'local';
const base='http://127.0.0.1:4401',out='artifacts/sequence-closeout/return';
await mkdir(out,{recursive:true});
const server=spawn(process.execPath,['node_modules/vite/bin/vite.js','preview','--host','127.0.0.1','--port','4401','--strictPort'],{stdio:'inherit'});let browser;
const rows=[],failures=[];
try{
 let up=false;for(let i=0;i<100;i++){try{if((await fetch(base)).ok){up=true;break;}}catch{}await new Promise(r=>setTimeout(r,250));}assert.ok(up);
 browser=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
 for(const variant of ['candidate']){
  const context=await browser.newContext({viewport:{width,height:844},deviceScaleFactor:1,isMobile:mobile,hasTouch:mobile,reducedMotion:'no-preference'}),page=await context.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  const cdp=await context.newCDPSession(page);await cdp.send('Network.enable');await cdp.send('Network.setCacheDisabled',{cacheDisabled:true});
  if(network==='limited')await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:150,downloadThroughput:200000,uploadThroughput:100000,connectionType:'cellular3g'});
  try{
   await page.goto(base+'/',{waitUntil:'domcontentloaded'});
   await page.waitForFunction(()=>{const q=new URLSearchParams(location.search);return q.get('return-resident')==='candidate'&&q.get('site-entry')==='adaptive'&&q.get('release-adaptive')==='candidate'&&!q.has('desktop-raster');},null,{timeout:15000});
   await page.waitForFunction(()=>document.querySelector('#gateway')?.dataset.live==='true',null,{timeout:100000});
   await page.evaluate(()=>window.__originalStage=document.querySelector('#stage'));
   const go=async selector=>{await page.locator(selector).evaluate(e=>scrollTo({top:e.getBoundingClientRect().top+scrollY+20,behavior:'instant'}));};
   const state=()=>page.evaluate(()=>{const s=document.querySelector('#stage'),f=document.querySelector('.hybrid-facility');return {at:performance.now(),y:scrollY,mounted:!!s,same:!!s&&s===window.__originalStage,live:document.querySelector('#gateway')?.dataset.live,reading:f?.dataset.reading,visible:f?.dataset.visible,dormant:s?.dataset.dormant,rendered:Number(s?.dataset.progress),target:Number(s?.dataset.targetProgress),frames:Number(s?.dataset.renderCount),requests:performance.getEntriesByType('resource').filter(r=>r.name.includes('/models/')).length,exit:Number(getComputedStyle(f).getPropertyValue('--exit-cover')),stageVisibility:s?getComputedStyle(s).visibility:null};});
   const stable=({expected=null,after=-1}={})=>page.waitForFunction(({expected,after})=>{const s=document.querySelector('#stage'),p=Number(s?.dataset.progress),t=Number(s?.dataset.targetProgress);return document.querySelector('#gateway')?.dataset.live==='true'&&s?.dataset.dormant!=='true'&&Number(s?.dataset.renderCount)>after&&Math.abs(p-t)<.01&&(expected===null||Math.abs(t-expected)<.01);},{expected,after},{timeout:60000});
   await go('#story>.chapter:last-child');await stable({expected:.953});const initial=await state();assert.equal(initial.same,true);
   if(variant==='control'){
    await go('#research');await page.waitForFunction(()=>!document.querySelector('#stage'),null,{timeout:30000});
    const outside=await state();await go('#story>.chapter:last-child');await page.waitForFunction(()=>!!document.querySelector('#stage'),null,{timeout:30000});
    const back=await state();assert.equal(back.same,false);rows.push({variant,width,network,initial,outside,back,errors});console.log('RETURN_CONTROL',JSON.stringify(rows.at(-1)));
   }else{
    const rounds=[];let contextLosses=0;page.on('console',m=>{if(/context lost/i.test(m.text()))contextLosses++;});
    for(let cycle=0;cycle<25;cycle++){
     await go(cycle%2===1?'#research':'.hybrid-footer');
     await page.waitForFunction(()=>document.querySelector('#stage')?.dataset.dormant==='true'&&document.querySelector('.hybrid-facility')?.dataset.visible==='false',null,{timeout:30000});
     const outside=await state();assert.equal(outside.same,true);assert.equal(outside.stageVisibility,'hidden');
     await page.waitForTimeout(350);const idle=await state();assert.equal(idle.frames,outside.frames,'no idle rendering in the final editorial sections');
     const t=await page.evaluate(()=>performance.now());await go('#story>.chapter:last-child');await stable({expected:initial.target,after:idle.frames});const back=await state();
     assert.equal(back.same,true);assert.equal(back.reading,'false');assert.equal(back.live,'true');assert.equal(back.stageVisibility,'visible');assert.ok(back.frames>idle.frames);
     assert.equal(back.requests,initial.requests,'no new model downloads');assert.ok(Math.abs(back.target-initial.target)<.02);assert.ok(Math.abs(back.rendered-back.target)<.01,'camera must match target at observation');
     rounds.push({cycle,outside,idle,back,resumeMs:back.at-t});await writeFile(out+'/cycles.json',JSON.stringify(rounds,null,2));console.log('RETURN_CYCLE',JSON.stringify({variant,width,network,cycle,resumeMs:back.at-t,target:back.target,rendered:back.rendered,frames:back.frames-idle.frames}));
     if(cycle===0||cycle===24)await page.screenshot({path:out+'/return-'+width+'-'+cycle+'.png',timeout:120000});
     if(cycle%5===0){await go('#story>.chapter:nth-child(4)');await stable();await go('#story>.chapter:last-child');await stable();}
    }
    await page.getByRole('button',{name:'Reading mode',exact:true}).click();await page.waitForFunction(()=>!document.querySelector('#stage'),null,{timeout:30000});
    assert.equal(rounds.length,25);assert.equal(contextLosses,0,'unexpected context loss');const times=rounds.map(r=>r.resumeMs).sort((a,b)=>a-b);rows.push({variant,width,network,initial,rounds,medianMs:times[12],p95Ms:times[23],maxMs:times[24],under100:times.filter(t=>t<100).length,explicitReadingDisposes:true,errors});console.log('RETURN_CANDIDATE',JSON.stringify(rows.at(-1)));
   }
   assert.deepEqual(errors,[]);
  }catch(e){const diagnostic=await page.evaluate(()=>({y:scrollY,gateway:{...document.querySelector('#gateway')?.dataset},stage:{...document.querySelector('#stage')?.dataset},facility:{...document.querySelector('.hybrid-facility')?.dataset}})).catch(()=>null);const failure={variant,width,network,error:String(e),errors,diagnostic};failures.push(failure);console.log('RETURN_FAILURE',JSON.stringify(failure));await page.screenshot({path:out+'/failure-'+variant+'.png',timeout:15000}).catch(()=>{});}finally{await context.close();await writeFile(out+'/report.json',JSON.stringify({rows,failures},null,2));}
 }
 await writeFile(out+'/report.json',JSON.stringify({rows,failures},null,2));assert.equal(failures.filter(f=>f.variant==='candidate').length,0,'candidate reverse return failed');
}finally{await browser?.close();server.kill();}
