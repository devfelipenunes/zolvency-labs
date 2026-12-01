const SCALE=1e9;
export function encodePacing(tables){
 const out={};for(const [key,chapters] of Object.entries(tables))out[key]=chapters.map(({curve,...meta})=>{
  const bytes=[];let last=0;for(let i=0;i<curve.length;i++){const q=Math.round(curve[i]*SCALE);let d=q-last;if(!Number.isSafeInteger(q)||d<0||(i>0&&d===0)||(i===0&&q!==0)||q>SCALE)throw Error('invalid pacing sample');last=q;while(d>=128){bytes.push(d%128|128);d=Math.floor(d/128);}bytes.push(d);}
  if(last!==SCALE)throw Error('invalid pacing endpoint');return {...meta,count:curve.length,delta:btoa(String.fromCharCode(...bytes))};
 });return out;
}
export function decodePacingChapter({count,delta,...meta}){
 if(!Number.isInteger(count)||count<2||count>100000||typeof delta!=='string'||delta.length>count*8)throw Error('invalid pacing header');
 const bytes=atob(delta),curve=[];let q=0,d=0,factor=1;
 for(let i=0;i<bytes.length;i++){const b=bytes.charCodeAt(i);d+=(b&127)*factor;if(d>SCALE)throw Error('invalid pacing delta');if(b&128){factor*=128;if(factor>128**4)throw Error('invalid pacing varint');continue;}if((curve.length===0&&d!==0)||(curve.length>0&&d<=0))throw Error('invalid pacing order');q+=d;if(q>SCALE)throw Error('invalid pacing sum');curve.push(q/SCALE);d=0;factor=1;}
 if(factor!==1||q!==SCALE||curve.length!==count)throw Error('invalid pacing length or endpoint');return {...meta,curve};
}
