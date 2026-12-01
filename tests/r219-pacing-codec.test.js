import test from 'node:test';import assert from 'node:assert/strict';
import source from '../src/graphics/generatedPacing.json' with {type:'json'};
import compact from '../src/graphics/generatedPacingCompact.json' with {type:'json'};
import {encodePacing,decodePacingChapter} from '../src/graphics/pacingCodec.js';
test('committed compact table matches deterministic encoding of all authored curves',()=>assert.deepEqual(encodePacing(source),compact));
test('each decoded curve preserves metadata, count, monotonicity and 5e-10 sample accuracy',()=>{for(const [k,chapters] of Object.entries(source)){assert.equal(compact[k].length,chapters.length);for(const [i,c] of chapters.entries()){const d=decodePacingChapter(compact[k][i]);assert.equal(d.curve.length,c.curve.length);for(const key of ['lo','hi','vh','cost'])assert.equal(d[key],c[key]);assert.equal(d.curve[0],0);assert.equal(d.curve.at(-1),1);for(let j=0;j<c.curve.length;j++){assert.ok(Math.abs(c.curve[j]-d.curve[j])<=5.001e-10);if(j)assert.ok(d.curve[j]>d.curve[j-1]);}}}});
test('reject invalid or truncated compact data',()=>{const c=compact.desktop[0];for(const bad of [{...c,count:0},{...c,count:c.count+1},{...c,delta:'AA=='},{...c,delta:'gA=='},{...c,delta:'/////w=='},{...c,delta:'!'}])assert.throws(()=>decodePacingChapter(bad));});
