import {chromium} from 'playwright';
import {spawn} from 'node:child_process';
import {mkdir,writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const width=Number(process.env.ENTRY_WIDTH||390),mobile=width<720,network=process.env.ENTRY_NETWORK||'local';
const base='http://127.0.0.1:4401',out='artifacts/sequence-reverse-return';
await mkdir(out,{recursive:true});
const server=spawn(process.execPath,['node_modules/vite/bin/vite.js','preview','--host','127.0.0.1','--port','4401','--strictPort'],{stdio:'inherit'});let browser;
const rows=[];
try{
 let up=false;for(let i=0;i<100;i++){try{if((await fetch(base)).ok){up=true;break;}}catch{}await new Promise(r=>setTimeout(r,250));}assert.ok(up);
 browser=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
 for(const variant of ['control','candidate']){
  const context=await browser.newContext({viewport:{width,height:844},deviceScaleFactor:1,isMobile:mobile,hasTouch:mobile,reducedMotion:'no-preference'}),page=await context.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  const cdp=await context.newCDPSession(page);await cdp.send('Network.enable');await cdp.send('Network.setCacheDisabled',{cacheDisabled:true});
  if(network==='limited')await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:150,downloadThroughput:200000,uploadThroughput:100000,connectionType:'cellular3g'});
  try{
   await page.goto(base+'/?hybrid=1&release-preview=candidate&v1-preview=candidate&transition-v2=sequence&return-resident='+variant,{waitUntil:'domcontentloaded'});
   await page.waitForFunction(()=>document.querySelector('#gateway')?.dataset.live==='true',null,{timeout:100000});
   await page.evaluate(()=>window.__originalStage=document.querySelector('#stage'));
   const go=async selector=>{await page.locator(selector).evaluate(e=>scrollTo({top:e.getBoundingClientRect().top+scrollY+20,behavior:'instant'}));};
   const state=()=>page.evaluate(()=>{const s=document.querySelector('#stage'),f=document.querySelector('.hybrid-facility');return {at:performance.now(),y:scrollY,mounted:!!s,same:!!s&&s===window.__originalStage,live:document.querySelector('#gateway')?.dataset.live,reading:f?.dataset.reading,visible:f?.dataset.visible,dormant:s?.dataset.dormant,rendered:Number(s?.dataset.progress),target:Number(s?.dataset.targetProgress),frames:Number(s?.dataset.renderCount),requests:performance.getEntriesByType('resource').filter(r=>r.name.includes('/models/')).length,exit:Number(getComputedStyle(f).getPropertyValue('--exit-cover')),stageVisibility:s?getComputedStyle(s).visibility:null};});
   const stable=()=>page.waitForFunction(()=>{const s=document.querySelector('#stage');return document.querySelector('#gateway')?.dataset.live==='true'&&s?.dataset.dormant!=='true'&&Math.abs(Number(s?.dataset.progress)-Number(s?.dataset.targetProgress))<.01;},null,{timeout:60000});
   await go('#story>.chapter:last-child');await stable();const initial=await state();assert.equal(initial.same,true);
   if(variant==='control'){
    await go('#research');await page.waitForFunction(()=>!document.querySelector('#stage'),null,{timeout:30000});
    const outside=await state();await go('#story>.chapter:last-child');await page.waitForFunction(()=>!!document.querySelector('#stage'),null,{timeout:30000});
    const back=await state();assert.equal(back.same,false);rows.push({variant,width,network,initial,outside,back,errors});console.log('RETURN_CONTROL',JSON.stringify(rows.at(-1)));
   }else{
    const rounds=[];
    for(let cycle=0;cycle<3;cycle++){
     await go(cycle===1?'#research':'.hybrid-footer');
     await page.waitForFunction(()=>document.querySelector('#stage')?.dataset.dormant==='true'&&document.querySelector('.hybrid-facility')?.dataset.visible==='false',null,{timeout:30000});
     const outside=await state();assert.equal(outside.same,true);assert.equal(outside.stageVisibility,'hidden');
     await page.waitForTimeout(1200);const idle=await state();assert.equal(idle.frames,outside.frames,'no idle rendering in the final editorial sections');
     const t=await page.evaluate(()=>performance.now());await go('#story>.chapter:last-child');await stable();const back=await state();
     assert.equal(back.same,true);assert.equal(back.reading,'false');assert.equal(back.live,'true');assert.equal(back.stageVisibility,'visible');assert.ok(back.frames>idle.frames);
     assert.equal(back.requests,initial.requests,'no new model downloads');assert.ok(Math.abs(back.target-initial.target)<.02);
     rounds.push({cycle,outside,idle,back,resumeMs:back.at-t});
     if(cycle===0)await page.screenshot({path:out+'/return-'+width+'.png',timeout:30000});
     await go('#story>.chapter:nth-child(4)');await stable();
     await go('#story>.chapter:last-child');await stable();
    }
    await page.getByRole('button',{name:'Reading mode',exact:true}).click();await page.waitForFunction(()=>!document.querySelector('#stage'),null,{timeout:30000});
    rows.push({variant,width,network,initial,rounds,explicitReadingDisposes:true,errors});console.log('RETURN_CANDIDATE',JSON.stringify(rows.at(-1)));
   }
   assert.deepEqual(errors,[]);
  }finally{await context.close();}
 }
 await writeFile(out+'/report.json',JSON.stringify(rows,null,2));
}finally{await browser?.close();server.kill();}
