import {chromium} from 'playwright';
import {spawn} from 'node:child_process';
import {mkdir,writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const width=Number(process.env.ENTRY_WIDTH||390),mobile=width<720,base='http://127.0.0.1:4399',out='artifacts/sequence-r6';
await mkdir(out,{recursive:true});
const server=spawn(process.execPath,['node_modules/vite/bin/vite.js','preview','--host','127.0.0.1','--port','4399','--strictPort'],{stdio:'inherit'});let browser;
const rows=[];
try{
 let up=false;for(let i=0;i<100;i++){try{if((await fetch(base)).ok){up=true;break;}}catch{}await new Promise(r=>setTimeout(r,250));}assert.ok(up);
 browser=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
 for(const variant of ['adaptive','complete']){
  const context=await browser.newContext({viewport:{width,height:844},deviceScaleFactor:1,isMobile:mobile,hasTouch:mobile,reducedMotion:'no-preference'}),page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
  let release,seen=false;const hold=new Promise(r=>release=r);
  try{
   await page.route(/\/models\/facility\/hangar(?:-low)?\.glb$/,async route=>{seen=true;await hold;await route.continue().catch(()=>{});});
   await page.goto(base+'/?site-entry='+variant,{waitUntil:'domcontentloaded'});
   await page.locator('.full-entry-gate').waitFor({timeout:10000});await page.waitForFunction(()=>!!document.querySelector('#stage'),null,{timeout:10000});
   await page.evaluate(()=>window.__adaptiveStage=document.querySelector('#stage'));
   if(variant==='adaptive'){
    await page.locator('.full-entry-gate').waitFor({state:'detached',timeout:12000});
    assert.equal(await page.locator('.hybrid-page').getAttribute('data-entry-budget-released'),'true');
    assert.equal(await page.locator('#gateway').getAttribute('data-live'),'false');
    assert.ok(seen,'hangar request must be held before admission');
    assert.equal(await page.evaluate(()=>window.__adaptiveStage===document.querySelector('#stage')),true);
    const unlocked=await page.evaluate(()=>performance.now());
    release();
    await page.waitForFunction(()=>document.querySelector('#gateway')?.dataset.live==='true',null,{timeout:100000});
    assert.equal(await page.evaluate(()=>window.__adaptiveStage===document.querySelector('#stage')),true);
    const ready=await page.evaluate(()=>({at:performance.now(),fence:document.querySelector('#stage')?.dataset.gpuPreflight}));
    assert.equal(ready.fence,'fenced');rows.push({variant,width,unlocked,ready,retained:true,errors});
   }else{
    await page.waitForTimeout(6500);
    assert.equal(await page.locator('.full-entry-gate').count(),1,'complete mode must still wait while hangar is held');
    assert.equal(await page.locator('#gateway').getAttribute('data-live'),'false');
    assert.ok(seen);release();await page.waitForFunction(()=>document.querySelector('#gateway')?.dataset.live==='true'||document.querySelector('.full-entry-gate')?.dataset.recovery==='timeout',null,{timeout:50000});
    rows.push({variant,width,retained:await page.evaluate(()=>window.__adaptiveStage===document.querySelector('#stage')),errors});
   }
   assert.deepEqual(errors,[]);
  }finally{release();await context.close();}
 }
 await writeFile(out+'/adaptive-'+width+'.json',JSON.stringify(rows,null,2));console.log('ADAPTIVE_ENTRY',JSON.stringify(rows));
}finally{await browser?.close();server.kill();}
