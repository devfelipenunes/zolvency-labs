import test from 'node:test';
import assert from 'node:assert/strict';
import {intentOpeningAllowed,openingPrefetch,takeOpeningPrefetch,cancelOpeningPrefetch} from '../src/experience/openingPrefetch.js';
const mobile={search:'?hybrid=1&hybrid-intent-prefetch=candidate',enabled:true,width:390};
test('intent prefetch permits 3G after stage eligibility, not before or on data saving routes',()=>{
 assert.equal(intentOpeningAllowed({...mobile,effectiveType:'3g'}),true);
 assert.equal(intentOpeningAllowed({...mobile,search:'?hybrid=1'}),false);
 for(const extra of [{enabled:false},{width:720},{width:0},{hidden:true},{saveData:true},{effectiveType:'2g'},{effectiveType:'slow-2g'},{search:'?hybrid=1&hybrid-intent-prefetch=control'},{search:'?hybrid=1&hybrid-intent-prefetch=candidate&hybrid-prefetch=control'},{search:'?hybrid=1&hybrid-intent-prefetch=candidate&hybrid-entrance=control'},{search:'?hybrid=1&hybrid-intent-prefetch=candidate&hybrid-perf=control'},{search:'?hybrid=1&hybrid-intent-prefetch=candidate&renderer=canvas'},{search:''}])assert.equal(intentOpeningAllowed({...mobile,...extra}),false,JSON.stringify(extra));
});
test('intent and idle callers share one transfer and the renderer can claim it once',async()=>{
 const url='/models/facility/hangar-low.glb',bytes=new ArrayBuffer(8);let calls=0;
 const fetcher=async(u,options)=>{calls++;assert.equal(u,url);assert.equal(options.priority,'high');return {ok:true,arrayBuffer:async()=>bytes};};
 try{const a=openingPrefetch(url,{fetcher,priority:'high'}),b=openingPrefetch(url,{fetcher});assert.equal(a,b);const claimed=takeOpeningPrefetch(url);assert.equal(takeOpeningPrefetch(url),null);assert.equal(await claimed,bytes);assert.equal(calls,1);}finally{cancelOpeningPrefetch();}
});
test('abandoning an unclaimed transfer aborts it',async()=>{
 let signal;const promise=openingPrefetch('/abandoned.glb',{fetcher:async(u,o)=>{signal=o.signal;return {ok:true,arrayBuffer:async()=>new ArrayBuffer(1)};}});cancelOpeningPrefetch();assert.equal(signal.aborted,true);assert.equal(takeOpeningPrefetch('/abandoned.glb'),null);await promise;
});
