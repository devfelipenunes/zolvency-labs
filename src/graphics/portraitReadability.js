import {windows,ramp} from './facilityCamera.js';
import {glyphHolds} from './glyphChoreography.js';
import {stageHandoff,sceneHandoffWindows} from './stageHandoff.js';
import {sceneTravel} from './scenePresence.js';
export function portraitReadabilityEnabled(search='',mobile=false){const q=new URLSearchParams(search);return mobile&&q.get('hybrid')==='1'&&q.get('portrait-readability')==='candidate'&&q.get('type-art')!=='control'&&q.get('hybrid-perf')!=='control';}
// Complete the incoming move sooner on portrait screens; leave desktop and
// outgoing motion unchanged. Every cut retains its exact offscreen endpoint.
export const portraitHandoffWindows=Object.freeze(sceneHandoffWindows.map((w,i)=>Object.freeze({...w,end:windows[i+1]+(glyphHolds[i+1]-windows[i+1])*.25})));
export function portraitHandoff(p){const h=stageHandoff(p,portraitHandoffWindows);return {...h,travel:sceneTravel(h)};}
export function portraitReadingFrame(base,index,a,x=0,y=0){const f=base(index,a,x,y);if(a>=1)return f;if(index===5)return {...f,x:0,y:-.34,halfWidth:.75,halfHeight:.30};if(index===1||index===3)return {...f,x:0,y:Math.max(-.26,f.y),halfWidth:.76,halfHeight:.36};return f;}
// Optical-only change: retain the collision-tested world-space camera position.
export function quantumPortraitPose(p,pose,mobile){if(!mobile)return pose;const k=ramp(p,.875,.915)*(1-ramp(p,.94,.95));if(!k)return pose;return {...pose,target:pose.target.map((v,i)=>i===1?v+.28*k:v),fov:Math.min(85,pose.fov+3*k)};}
