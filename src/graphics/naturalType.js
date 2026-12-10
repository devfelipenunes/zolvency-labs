import {typePolishEnabled} from './typePolish.js';
// Second audition: no default promotion, and both rollback flags remain effective.
export function naturalTypeEnabled(search=''){return typePolishEnabled(search)&&new URLSearchParams(search).get('type-natural')==='candidate';}
const profiles=Object.freeze([
 {name:'origin',color:0xf4f4ed,fill:0xdde7e0,energy:.13,x:0,y:-.21,w:.84,h:.38,depth:.62},
 {name:'blockchain',color:0xeaf4ef,fill:0xcfe5d9,energy:.12,x:-.04,y:-.29,w:.80,h:.36,depth:.62},
 {name:'infrastructure',color:0xf0f3f4,fill:0xc9dce9,energy:.14,x:.02,y:-.30,w:.82,h:.36,depth:.64},
 {name:'cryptography',color:0xf6f5ef,fill:0xe1e8e4,energy:.16,x:-.025,y:-.18,w:.80,h:.38,depth:.58},
 {name:'intelligence',color:0xf0f4ef,fill:0xd6e8db,energy:.13,x:-.03,y:-.35,w:.80,h:.35,depth:.62},
 {name:'quantum',color:0xf3f4f0,fill:0xd1e2ed,energy:.15,x:0,y:-.59,w:.75,h:.23,depth:.35},
 {name:'convergence',color:0xf8f7f1,fill:0xe1e8e2,energy:.17,x:0,y:-.02,w:.84,h:.39,depth:.62},
]);
export const naturalProfile=index=>profiles[index]??profiles[0];
export function naturalFinish(role,index){const p=naturalProfile(index),title=role==='headline';return {color:p.color,emissive:p.fill,emissiveIntensity:Math.min(.19,p.energy+(title?0:.015)),roughness:title?.54:.66,metalness:title?.10:.035};}
export function naturalFrame(base,index,aspect){const p=naturalProfile(index),portrait=aspect<1;if(portrait)return {...base,x:p.x,y:p.y,halfWidth:p.w,halfHeight:p.h};return {...base,x:index===5?-.36:base.x,y:index===5?-.38:base.y-.035,halfWidth:index===5?.43:Math.min(base.halfWidth,.62),halfHeight:index===5?.31:base.halfHeight};}
// Cap recovery to one small step. Never override the severe-load governor or exceed device DPR.
export function naturalRaster(ratio,device,scale,mobile,reading){if(!reading||scale<.70)return ratio;const ceiling=Math.min(mobile?1.40:1.50,Math.max(1,device||1));return Math.max(ratio,ceiling*Math.min(1,scale+.15));}
