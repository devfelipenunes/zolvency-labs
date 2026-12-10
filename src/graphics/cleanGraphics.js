import {naturalTypeEnabled,naturalFrame,naturalFinish} from './naturalType.js';
// Independent art audition. No new geometry or postprocess passes.
export function cleanGraphicsEnabled(search=''){const q=new URLSearchParams(search);return naturalTypeEnabled(search)&&q.get('clean-graphics')==='candidate'&&!q.has('diagnostics');}
// Limited to named rack glass in the server set. Keep existing texture maps,
// reflections and mesh, but remove refractive framebuffer sampling.
export function rackGlassProxy(m,id){if(id!=='servers'||!m.isMeshPhysicalMaterial||!/rack/i.test(m.name??'')||!/glass/i.test(m.name??'')||!(m.transmission>.05))return false;
 m.transmission=0;m.transparent=true;m.opacity=.15;m.depthWrite=false;m.roughness=.20;m.envMapIntensity=.24;m.needsUpdate=true;return true;
}
export function cleanFrame(base,index,aspect){const f=naturalFrame(base,index,aspect);if(index===4)return aspect<1?{...f,x:-.055,y:-.49,halfWidth:.76,halfHeight:.31}:{...f,x:-.32,y:-.16,halfWidth:.47,halfHeight:.35};
 if(index===6)return {...f,y:aspect<1?.13:.12,halfHeight:aspect<1?.35:.36};return f;}
export function cleanFinish(role,index){const f=naturalFinish(role,index);if(role==='body'&&[0,4,6].includes(index))return {...f,color:0xf6f8f4,emissiveIntensity:Math.min(.20,f.emissiveIntensity+.025)};return f;}
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x);};
const band=(p,a,b,c,d)=>ease((p-a)/(b-a))*(1-ease((p-c)/(d-c)));
export function cleanGrade(p){const rack=band(p,.115,.17,.415,.49),ops=band(p,.68,.715,.75,.82),final=ease((p-.95)/.04);return {fill:1+.09*rack+.07*ops,head:1-.16*rack-.09*ops,hall:1-.12*rack-.10*ops,env:1+.06*rack,exposure:1-.025*rack-.02*final,bloom:1-.40*rack-.18*ops-.12*final};}
