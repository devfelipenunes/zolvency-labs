// Opt-in visual qualification; never overrides the global rollback.
export const typePolishEnabled=(search='')=>{const q=new URLSearchParams(search);return q.get('type-polish')==='candidate'&&q.get('hybrid-perf')!=='control'&&q.get('type-art')!=='control';};
export const typePolishFinish=role=>role==='headline'?{color:0xe5e9e5,emissive:0x899b94,emissiveIntensity:.16,metalness:.13,roughness:.64}:{color:0xd6dfda,emissive:0x8a9b94,emissiveIntensity:.20,metalness:.06,roughness:.76};
export const typePolishGeometry=role=>role==='headline'?{depth:.145,bevel:.010}:{depth:.065,bevel:0};
// Preserve governor authority: no fixed full-resolution rendering during stalls.
export function typePolishRaster(ratio,device,governor,mobile){const cap=Math.min(mobile?1.25:1.35,Math.max(.1,device||1));return Math.max(ratio,cap*Math.max(0,Math.min(1,governor)));}
const verticalOffsets=Object.freeze([.04,.04,.04,.02,.04,.06,.04]);
export function typePolishFrame(base,index,aspect){const dy=verticalOffsets[index];if(dy===undefined)return base;return {...base,y:Math.max(-.30,Math.min(.10,base.y+dy)),halfWidth:Math.max(base.halfWidth,aspect<1?.86:.64)};}
