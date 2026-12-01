import {chromium} from 'playwright';import {spawn} from 'node:child_process';import {mkdir,writeFile} from 'node:fs/promises';import assert from 'node:assert/strict';
const out='artifacts/webgl-recovery',base='http://127.0.0.1:4277';await mkdir(out,{recursive:true});const server=spawn('npm',['run','preview','--','--host','127.0.0.1','--port','4277','--strictPort'],{stdio:'inherit'});let browser;
const rows=[];
try{let available=false;for(let i=0;i<80;i++){try{if((await fetch(base)).ok){available=true;break;}}catch{}await new Promise(r=>setTimeout(r,250));}assert.ok(available);
browser=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
for(const kind of ['asset-failure','context-loss']){
 const context=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true,reducedMotion:'no-preference'}),page=await context.newPage(),errors=[];let aborted=0;page.on('pageerror',e=>errors.push(e.message));
 if(kind==='asset-failure')await page.route('**/models/facility/hangar-low.glb',route=>{aborted++;return route.abort('failed');});
 await page.goto(base+'/?hybrid=1&release-preview=candidate',{waitUntil:'domcontentloaded'});await page.getByRole('heading',{level:1}).waitFor();
 const portal=await page.locator('#gateway').evaluate(e=>e.offsetTop);await page.evaluate(y=>scrollTo({top:y,behavior:'instant'}),portal);
 if(kind==='context-loss'){await page.waitForFunction(()=>document.querySelector('#gateway')?.dataset.live==='true',null,{timeout:120000});const lost=await page.evaluate(()=>{const c=document.getElementById('three-scene'),gl=c?.getContext('webgl2'),ext=gl?.getExtension('WEBGL_lose_context');if(!ext)return false;ext.loseContext();return true;});assert.equal(lost,true,'actual context loss extension required');}
 await page.waitForFunction(()=>document.querySelector('#gateway')?.dataset.phase==='error'&&document.querySelector('.hybrid-facility')?.dataset.reading==='true'&&document.querySelector('#stage')?.dataset.renderer==='canvas',null,{timeout:120000});
 assert.equal(await page.locator('#gateway').getAttribute('data-live'),'false');assert.equal(await page.locator('#three-scene').count(),0);if(kind==='asset-failure')assert.ok(aborted>0);
 await page.screenshot({path:out+'/'+kind+'-fallback.png',timeout:120000});if(kind==='asset-failure')await page.unroute('**/models/facility/hangar-low.glb');
 await page.locator('#gateway').getByRole('button',{name:'Use reading mode'}).click();await page.waitForFunction(()=>!document.getElementById('stage'));await page.locator('#gateway').getByRole('button',{name:'Enable 3D'}).click();await page.evaluate(y=>scrollTo({top:y,behavior:'instant'}),portal);
 await page.waitForFunction(()=>document.querySelector('#gateway')?.dataset.live==='true'&&document.getElementById('three-scene'),null,{timeout:120000});assert.deepEqual(errors,[]);await page.screenshot({path:out+'/'+kind+'-recovered.png',timeout:120000});rows.push({kind,fallback:true,recovered:true,aborted,errors});await context.close();
}
await writeFile(out+'/report.json',JSON.stringify({rows,limitation:'Actual Chromium SwiftShader context-loss injection and simulated network failure, not physical device recovery.'},null,2));
}finally{await browser?.close();server.kill();}
