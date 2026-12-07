import test from 'node:test';
import assert from 'node:assert/strict';
import {assetConcurrency} from '../src/graphics/assetConcurrency.js';
test('R2 four concurrent loads are opt-in, with identical rollback',()=>{
 const q='?hybrid=1&asset-concurrency=four';
 assert.equal(assetConcurrency(q),4);
 assert.equal(assetConcurrency('?hybrid=1'),2);
 assert.equal(assetConcurrency('?hybrid=1&asset-concurrency=candidate'),3);
 assert.equal(assetConcurrency(q+'&hybrid-perf=control'),2);
 assert.equal(assetConcurrency('?asset-concurrency=four'),2);
 for(const c of [{saveData:true},{effectiveType:'2g'},{effectiveType:'slow-2g'}])assert.equal(assetConcurrency(q,c),2);
});
