import {chromium} from 'playwright';
import {spawn} from 'node:child_process';
import {mkdir,writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const width=Number(process.env.ENTRY_WIDTH||390),mobile=width<720,base='http://127.0.0.1:4406',out='artifacts/sequence-closeout/stability';
await mkdir(out,{recursive:true});const server=spawn(process.execPath,['node_modules/vite/bin/vite.js','preview','--host','127.0.0.1','--port','4406','--strictPort'],{stdio:'inherit'});
const flags='?hybrid=1&release-preview=candidate&v1-preview=candidate&transition-v2=sequence&site-entry=adaptive&return-resident=candidate&release-adaptive=candidate&desktop-raster=candidate';
let browser;const rows=[],failures=[];
try{
 let up=false;for(let i=0;i<100;i++){try{if((await fetch(base)).ok){up=true;break;}}catch{}await new Promise(r=>setTimeout(r,250));}assert.ok(up);
 browser=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
 for(const mode of ['reduced','reading','rollback','lifecycle']){
  const ctx=await browser.newContext({viewport:{width,height:844},deviceScaleFactor:1,isMobile:mobile,hasTouch:mobile,reducedMotion:mode==='reduced'?'reduce':'no-preference'}),page=await ctx.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
  try{
   await page.addInitScript(()=>{window.__contexts=[];const get=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...args){const c=get.call(this,t,...args);if(c&&/^webgl/.test(t)&&!window.__contexts.includes(c))window.__contexts.push(c);return c;};});
   await page.goto(base+'/'+flags+(mode==='rollback'?'&hybrid-perf=control':''),{waitUntil:'domcontentloaded'});
   await page.locator('.hybrid-page').waitFor({timeout:20000});
   const report=()=>page.evaluate(()=>({gate:!!document.querySelector('.full-entry-gate'),stage:!!document.querySelector('#stage'),ready:document.querySelector('#gateway')?.dataset.live,reading:document.querySelector('.hybrid-facility')?.dataset.reading,contexts:window.__contexts.length,active:window.__contexts.filter(c=>!c.isContextLost()).length,resident:document.querySelector('.hybrid-page')?.dataset.returnResident}));
   if(mode==='reduced'){await page.waitForTimeout(1000);const s=await report();assert.equal(s.gate,false);assert.equal(s.stage,false);assert.equal(s.contexts,0);rows.push({mode,...s});}
   else if(mode==='reading'){await page.getByRole('button',{name:'Continue in reading mode',exact:true}).click({timeout:10000});await page.waitForFunction(()=>!document.querySelector('#stage')&&!document.querySelector('.full-entry-gate'),null,{timeout:30000});const s=await report();assert.equal(s.reading,'true');rows.push({mode,...s});}
   else if(mode==='rollback'){const s=await report();assert.equal(s.gate,false);assert.equal(s.resident,'false');rows.push({mode,...s});}
   else{
    await page.waitForFunction(()=>document.querySelector('#gateway')?.dataset.live==='true',null,{timeout:120000});const before=await report();assert.equal(before.active,1);
    for(let i=0;i<3;i++){
     await page.locator('#story>.chapter:last-child').evaluate(e=>scrollTo({top:e.getBoundingClientRect().top+scrollY+20,behavior:'instant'}));
     await page.getByRole('button',{name:'Reading mode',exact:true}).click({timeout:30000});await page.waitForFunction(()=>!document.querySelector('#stage'),null,{timeout:30000});
     await page.waitForFunction(()=>window.__contexts.every(c=>c.isContextLost()),null,{timeout:15000});const off=await report();assert.equal(off.stage,false);assert.equal(off.active,0,'explicit disposal must release all WebGL contexts');
     await page.locator('#gateway').evaluate(e=>scrollTo({top:e.getBoundingClientRect().top+scrollY,behavior:'instant'}));
     await page.locator('#gateway').getByRole('button',{name:'Enable 3D',exact:true}).click();
     await page.waitForFunction(()=>document.querySelector('#gateway')?.dataset.live==='true',null,{timeout:120000});
     const on=await report();assert.equal(on.active,1,'exactly one live WebGL context after recreation');rows.push({mode,cycle:i,off,on});
    }
   }
   assert.deepEqual(errors,[]);
  }catch(e){failures.push({mode,error:String(e),errors});await page.screenshot({path:out+'/failure-'+mode+'.png',timeout:20000}).catch(()=>{});}finally{await ctx.close();await writeFile(out+'/report.json',JSON.stringify({rows,failures},null,2));}
 }
 console.log('CLOSEOUT_STABILITY',JSON.stringify({width,rows,failures}));assert.equal(failures.length,0);
}finally{await browser?.close();server.kill();}
