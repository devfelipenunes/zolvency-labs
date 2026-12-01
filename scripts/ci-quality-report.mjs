import {readFile,writeFile,mkdir,appendFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const dir=process.env.CI_RESULTS_DIR??'ci-results',out='artifacts/quality';await mkdir(out,{recursive:true});
const median=a=>{assert.ok(a.length>0&&a.every(Number.isFinite));const s=[...a].sort((x,y)=>x-y);return s[Math.floor(s.length/2)];};
const expectedInventory=process.env.CI_EXPECTED_INVENTORY;assert.match(expectedInventory??'',/^[a-f0-9]{64}$/,'missing producer inventory identity');
const expectedResults=[...['local','limited'].flatMap(n=>['control','release','rollback'].map(v=>'startup-'+n+'-'+v)),...['390-source','390-meshopt','1280-meshopt'].map(v=>'visual-'+v),'reading','browser-firefox','browser-webkit','recovery'];
for(const label of expectedResults){const stamp=JSON.parse(await readFile(dir+'/ci-result-'+label+'/build-provenance.json','utf8'));assert.equal(stamp.inventorySha256,expectedInventory,label+' tested a different build');assert.equal(stamp.commit,process.env.GITHUB_SHA,label+' tested another commit');assert.equal(stamp.run,process.env.GITHUB_RUN_ID,label+' belongs to another run');}
const rows=[],warnings=[];
for(const network of ['local','limited'])for(const variant of ['control','release','rollback']){
 const samples=JSON.parse(await readFile(dir+'/ci-result-startup-'+network+'-'+variant+'/summary.json','utf8'));assert.equal(samples.length,3);assert.equal(new Set(samples.map(s=>s.repeat)).size,3);
 for(const s of samples){assert.equal(s.network,network);assert.equal(s.variant,variant);assert.equal(s.completed,true);assert.equal(s.final.live,'true');assert.deepEqual(s.errors,[]);assert.equal(s.quantumVariant,variant==='release'?'meshopt':'source');assert.equal(s.firstEarlyVisibleMs,null);}
 rows.push({network,variant,samples:samples.length,medianMs:median(samples.map(s=>s.firstLiveMs)),medianBytes:median(samples.map(s=>s.modelTransferBytes))});
}
for(const network of ['local','limited']){
 const a=rows.find(r=>r.network===network&&r.variant==='control'),b=rows.find(r=>r.network===network&&r.variant==='release');
 assert.ok(b.medianBytes<=a.medianBytes-450000,'selected release must preserve at least 450 KB model-transfer savings vs source');
 if(b.medianMs>a.medianMs*1.15)warnings.push(network+': release median more than 15% slower; investigate runner variance before release');
}
const visuals=[];
for(const label of ['390-source','390-meshopt','1280-meshopt','reading']){
 const report=JSON.parse(await readFile(dir+'/ci-result-'+(label==='reading'?'reading':'visual-'+label)+'/report.json','utf8'));
 assert.ok(report.results.length>0);for(const row of report.results){assert.deepEqual(row.errors,[]);assert.equal(row.heroNoGraphics,true);assert.equal(row.directResearchNoStage,true);assert.equal(row.policyVerified,true);}
 visuals.push({label,results:report.results.length});
}
const browsers=[];for(const engine of ['firefox','webkit']){const r=JSON.parse(await readFile(dir+'/ci-result-browser-'+engine+'/report.json','utf8'));assert.equal(r.engine,engine);assert.equal(r.reading,true);assert.equal(r.policyVerified,true);browsers.push(r);}
const recovery=JSON.parse(await readFile(dir+'/ci-result-recovery/report.json','utf8'));assert.deepEqual(recovery.rows.map(r=>r.kind).sort(),['asset-failure','context-loss']);for(const row of recovery.rows){assert.equal(row.fallback,true);assert.equal(row.recovered,true);assert.deepEqual(row.errors,[]);}
const report={rows,visuals,browsers,recovery,warnings,limitations:['Timing is a software-rendered runner comparison, not physical-device performance. Timing regression threshold is advisory, while transfer budget and functional contracts are hard gates.','Browser compatibility tests cover reading/reduced-motion mode, not live WebGL on Firefox or Safari.']};
await writeFile(out+'/report.json',JSON.stringify(report,null,2));const md=['## Qualification dashboard','| Network | Variant | Median ready | Median model transfer |','| --- | --- | ---: | ---: |',...rows.map(r=>'| '+r.network+' | '+r.variant+' | '+(r.medianMs/1000).toFixed(2)+' s | '+(r.medianBytes/1000).toFixed(1)+' KB |'),'','Transfer savings gate: passed (≥450 KB).','',...warnings.map(w=>'- WARNING: '+w),'','WebGL recovery: both asset failure and actual context-loss cases recovered.','All mandatory functional reports present. Timing warnings are advisory; visual differences require review.'];
await writeFile(out+'/report.md',md.join('\n')+'\n');if(process.env.GITHUB_STEP_SUMMARY)await appendFile(process.env.GITHUB_STEP_SUMMARY,md.join('\n')+'\n');console.log('CI_QUALITY',JSON.stringify(report));
