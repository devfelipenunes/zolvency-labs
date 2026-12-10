import test from 'node:test';
import assert from 'node:assert/strict';
import {retainSequenceOnReturn} from '../src/experience/transitionV2.js';
import {fullSiteEntryAllowed,adaptiveSiteEntry,adaptiveEntryBudgetMs,fullEntryReady} from '../src/experience/fullSiteEntry.js';
import {createRenderQueue} from '../src/graphics/renderPerformance.js';
test('resident return eligibility and rollback across 96 combinations',()=>{
 for(const mode of ['sequence','match','control'])for(const eager of [true,false])for(const fullEntry of [true,false])for(const prepared of [true,false])for(const flag of ['candidate','control'])for(const rollback of ['candidate','control']){
  assert.equal(retainSequenceOnReturn('?hybrid=1&return-resident='+flag+'&hybrid-perf='+rollback,{mode,eager,fullEntry,prepared}),mode==='sequence'&&(eager||fullEntry)&&prepared&&flag==='candidate'&&rollback!=='control');
 }
});
test('adaptive loader remains opt-in and respects accessibility/network and rollback',()=>{
 const search='?hybrid=1&site-entry=adaptive';
 assert.equal(adaptiveEntryBudgetMs,5000);assert.equal(adaptiveSiteEntry(search),true);assert.equal(adaptiveSiteEntry('?site-entry=complete'),false);
 assert.equal(fullSiteEntryAllowed({search}),true);
 for(const extra of [{reduced:true},{saveData:true},{effectiveType:'2g'},{hash:'#research'}])assert.equal(fullSiteEntryAllowed({search,...extra}),false);
 assert.equal(fullSiteEntryAllowed({search:search+'&hybrid-perf=control'}),false);
 assert.equal(fullEntryReady({phase:'ready'},true),false);assert.equal(fullEntryReady({phase:'assets'}),false);
});
test('suspended queue draws zero frames and resumes newest target, then disposes',()=>{
 let id=0;const callbacks=new Map(),frames=[];
 const queue=createRenderQueue(p=>frames.push(p),{raf:f=>{callbacks.set(++id,f);return id},cancel:i=>callbacks.delete(i),timer:()=>0,clear:()=>{},hidden:()=>false,idleMs:()=>Infinity});
 const tick=()=>{const pending=[...callbacks.values()];callbacks.clear();pending.forEach(f=>f(10));};
 queue.request(.95);tick();queue.setSuspended(true);queue.request(1);queue.request(.92);tick();assert.deepEqual(frames,[.95]);
 queue.setSuspended(false);tick();assert.deepEqual(frames,[.95,.92]);queue.dispose();queue.request(0);tick();assert.deepEqual(frames,[.95,.92]);
});
