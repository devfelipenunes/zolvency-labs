import {naturalTypeEnabled,naturalFrame,naturalFinish,naturalRaster} from './naturalType.js';
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
export const cinematicTypeEnabled=(search='')=>naturalTypeEnabled(search)&&new URLSearchParams(search).get('type-cinematic')==='candidate';
const profiles=Object.freeze([
 {name:'origin',env:.90,emission:.105,bevel:.012,depth:.16,y:-.23,w:.83,h:.38,tilt:.045,bloom:.82},
 {name:'blockchain',env:.84,emission:.095,bevel:.011,depth:.15,y:-.29,w:.80,h:.36,tilt:-.055,bloom:.76},
 {name:'infrastructure',env:.87,emission:.10,bevel:.011,depth:.15,y:-.31,w:.80,h:.36,tilt:.045,bloom:.72},
 {name:'cryptography',env:.76,emission:.13,bevel:.010,depth:.14,y:-.20,w:.81,h:.37,tilt:-.04,bloom:.86},
 {name:'intelligence',env:.82,emission:.105,bevel:.011,depth:.15,y:-.34,w:.79,h:.36,tilt:.05,bloom:.74},
 {name:'quantum',env:.78,emission:.115,bevel:.010,depth:.14,y:-.53,w:.80,h:.30,tilt:-.035,bloom:.76},
 {name:'convergence',env:.86,emission:.135,bevel:.011,depth:.15,y:-.04,w:.83,h:.39,tilt:.04,bloom:.78},
]);
export const cinematicProfile=i=>profiles[i]??profiles[0];
export function cinematicFinish(role,i){const p=cinematicProfile(i),title=role==='headline';return {...naturalFinish(role,i),emissiveIntensity:p.emission+(title?0:.015),envMapIntensity:p.env,roughness:title?.57:.68,metalness:title?.09:.025};}
export function cinematicGeometry(role,i){const p=cinematicProfile(i);return role==='headline'?{depth:p.depth,bevel:p.bevel}:{depth:.075,bevel:.003};}
export function cinematicFrame(base,i,a){const f=naturalFrame(base,i,a),p=cinematicProfile(i);if(a<1)return {...f,y:p.y,halfWidth:p.w,halfHeight:p.h};return i===5?{...f,x:-.31,y:-.38,halfWidth:.47,halfHeight:.34}:{...f,y:clamp(f.y,-.36,.10)};}
export function cinematicArc(h){return h.kind==='hold'?0:Math.sin(Math.PI*clamp(h.u,0,1))**2;}
export function cinematicBias(h,projected,frame,mask){const k=cinematicArc(h)*(1-clamp(mask/.65,0,1));if(!projected||!Number.isFinite(projected.x)||!Number.isFinite(projected.y))return {x:frame.x,y:frame.y,k:0};return {x:clamp(frame.x+clamp(projected.x-frame.x,-.18,.18)*k*.65,-.92+frame.halfWidth,.92-frame.halfWidth),y:clamp(frame.y+clamp(projected.y-frame.y,-.18,.18)*k*.55,-.94+frame.halfHeight,.94-frame.halfHeight),k};}
export function cinematicMotion(move,h){const k=cinematicArc(h);return {...move,z:move.z*(1+.20*k),yaw:cinematicProfile(h.index).tilt*k};}
export function cinematicRaster(ratio,device,scale,mobile,reading){const r=naturalRaster(ratio,device,scale,mobile,reading);if(!reading||scale<.85)return r;return Math.max(r,Math.min(mobile?1.5:1.65,Math.max(1,device||1))*scale);}
export function cinematicBloom(base,index,arc){return base*(cinematicProfile(index).bloom+(1-cinematicProfile(index).bloom)*clamp(arc,0,1));}
