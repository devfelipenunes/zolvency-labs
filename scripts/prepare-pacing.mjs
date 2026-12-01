import {createPacing} from '../src/graphics/cameraPacing.js';
import {composedPose} from '../src/graphics/composedRail.js';
import {reviewPose} from '../src/graphics/visualReview.js';
import {stabilizedPose} from '../src/graphics/editorialCamera.js';
import {directedCut} from '../src/graphics/cinematicCut.js';
import {readFile,writeFile} from 'node:fs/promises';
import {encodePacing} from '../src/graphics/pacingCodec.js';
const path=new URL('../src/graphics/generatedPacing.json',import.meta.url);
const next={desktop:createPacing({mobile:false}).chapters,mobile:createPacing({mobile:true}).chapters,composedDesktop:createPacing({mobile:false,poseFor:p=>directedCut(p,false,null,(q,m)=>composedPose(q,m,(x,n)=>stabilizedPose(x,n,(a,b)=>reviewPose(a,b,true,'aisle','opposite',true,'brand-hero'))))}).chapters};
let previous;try{previous=JSON.parse(await readFile(path,'utf8'));}catch{}
const equivalent=(a,b)=>a&&b&&a.length===b.length&&a.every((v,i)=>['lo','hi','vh','cost'].every(k=>Math.abs(v[k]-b[i][k])<1e-10)&&v.curve.length===b[i].curve.length&&v.curve.every((x,j)=>Math.abs(x-b[i].curve[j])<1e-10));
if(!equivalent(previous?.desktop,next.desktop)||!equivalent(previous?.mobile,next.mobile)||!equivalent(previous?.composedDesktop,next.composedDesktop)){await writeFile(path,JSON.stringify(next)+'\n');console.log('Regenerated pacing tables after authored route change');}else console.log('Verified committed pacing tables; no source changes');

// Encode the verified committed source to avoid build-to-build rounding drift.
const compactPath=new URL('../src/graphics/generatedPacingCompact.json',import.meta.url),canonical=JSON.parse(await readFile(path,'utf8')),encoded=JSON.stringify(encodePacing(canonical))+'\n';let existing='';try{existing=await readFile(compactPath,'utf8');}catch{}if(existing!==encoded){await writeFile(compactPath,encoded);console.log('Regenerated compact pacing data');}else console.log('Verified compact pacing data');
