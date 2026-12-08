// Original Zolvency prototypes: no dependency or additional renderer.
const modes=new Set(['portal','match','sequence']);
export function transitionV2Mode(search=''){
 const q=new URLSearchParams(search),mode=q.get('transition-v2');
 return q.get('hybrid')==='1'&&modes.has(mode)&&q.get('hybrid-perf')!=='control'&&q.get('hybrid-entrance')!=='control'&&!q.has('diagnostics')?mode:'control';
}
const clamp=x=>Math.max(0,Math.min(1,x));
const ease=x=>{const t=clamp(x);return t*t*(3-2*t);};
export function transitionV2Frame(mode,entry,cover,copy){
 const t=clamp(Number.isFinite(entry)?entry:0);
 if(mode==='portal')return {aperture:1-ease((t-.05)/.82),cover:1,copy:1-ease((t-.28)/.58)};
 if(mode==='match')return {aperture:0,cover:1-ease((t-.12)/.45),copy:1-ease((t-.2)/.68)};
 if(mode==='sequence')return {aperture:0,cover:1-ease(t/.22),copy:1-ease((t-.12)/.76)};
 return {aperture:0,cover,copy};
}
export function eagerSequenceAllowed({mode,hash='',reduced=false,saveData=false,effectiveType=''}={}){
 return mode==='sequence'&&!reduced&&!saveData&&!['slow-2g','2g'].includes(effectiveType)&&(!hash||hash==='#top');
}

// Explicit reverse-return experiment: retain only a fully prepared engine, not a partially loaded scene.
export function retainSequenceOnReturn(search='',{mode,eager=false,fullEntry=false,prepared=false}={}){
 const q=new URLSearchParams(search);return mode==='sequence'&&q.get('hybrid')==='1'&&q.get('return-resident')==='candidate'&&q.get('hybrid-perf')!=='control'&&(eager||fullEntry)&&prepared===true;
}
