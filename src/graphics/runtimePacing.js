import {windows,clamp} from './facilityCamera.js';
import prepared from './generatedPacingCompact.json' with {type:'json'};
import {decodePacingChapter} from './pacingCodec.js';
import {redistributeReading} from './readingPacing.js';
import {editorialEditions} from '../editorialStory.js';
export function pacingFromChapters(chapters){
 function progress(index,local){
  const c=chapters[index],x=clamp(local);if(x===0)return c.lo;if(x===1)return c.hi;
  let a=0,b=c.curve.length-1;while(b-a>1){const m=(a+b)>>1;if(c.curve[m]<=x)a=m;else b=m;}
  const q=(a+(x-c.curve[a])/(c.curve[b]-c.curve[a]))/(c.curve.length-1);
  return c.lo+(c.hi-c.lo)*q;
 }
 function local(index,p){const c=chapters[index],x=clamp((p-c.lo)/(c.hi-c.lo))*(c.curve.length-1),j=Math.min(c.curve.length-2,Math.floor(x));return c.curve[j]+(c.curve[j+1]-c.curve[j])*(x-j);}
 return {chapters,progress,local};
}
export function pacedStoryProgress(scroll,starts,max,pacing){
 if(max<=0)return {progress:0,index:0};
 const y=scroll<=1?0:scroll>=max-1?max:Math.max(0,Math.min(max,scroll));
 let index=0;for(let i=1;i<starts.length;i++)if(y>=starts[i])index=i;
 const a=starts[index],b=starts[index+1]??max;
 return {index,progress:pacing.progress(index,b>a?clamp((y-a)/(b-a)):1)};
}


const pacingCache=new Map();
export function getPacing(mobile=false,edition='control',railMode='control'){
 railMode=mobile?'control':railMode;edition=editorialEditions.includes(edition)?edition:'control';
 const key=(mobile?'mobile':'desktop')+':'+edition+':'+railMode;
 if(!pacingCache.has(key)){const table=prepared[railMode==='composed'?'composedDesktop':mobile?'mobile':'desktop'];
  if(!Array.isArray(table)||table.length!==windows.length-1)throw Error('missing committed pacing table');
  const base=table.map(decodePacingChapter);pacingCache.set(key,pacingFromChapters(redistributeReading(base,edition)));
 }
 return pacingCache.get(key);
}
