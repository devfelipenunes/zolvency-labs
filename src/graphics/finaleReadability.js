import {ramp} from './facilityCamera.js';
export function finaleReadabilityEnabled(search=''){const q=new URLSearchParams(search);return q.get('hybrid')==='1'&&q.get('finale-readability')==='candidate'&&q.get('hybrid-perf')!=='control'&&q.get('type-art')!=='control';}
// Keep material contrast local to text, never change global exposure.
export function readableGlyphFinish(role){return role==='headline'?{color:0xf3fff8,emissive:0xc2dfd1,intensity:.49}:{color:0xd9eee5,emissive:0xb3d2c3,intensity:.48};}
export function finaleOpticalPose(p,pose,mobile){const k=ramp(p,.978,.992);if(!k)return pose;return {...pose,target:pose.target.map((v,i)=>i===1?v+(mobile?.46:.30)*k:v),fov:Math.max(25,pose.fov-(mobile?2:1)*k)};}
