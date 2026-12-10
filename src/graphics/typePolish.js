// F01–F03: candidate only. Preserve the existing GPU governor and control route.
export function typePolishEnabled(search=''){const q=new URLSearchParams(search);return q.get('hybrid')==='1'&&q.get('type-polish')==='candidate'&&q.get('hybrid-perf')!=='control'&&q.get('type-art')!=='control';}
export function glyphPolish(role){return role==='headline'?{depth:.09,bevel:.006,segments:6,color:0xe7eee8,emissive:0x91aaa0,intensity:.12,roughness:.84}:{depth:.045,bevel:0,segments:4,color:0xc8d3d1,emissive:0x91aaa0,intensity:.14,roughness:.88};}
export function polishedRasterRatio(ratio,device=1,scale=1){const cap=Math.min(1.25,Math.max(.1,device));return Math.max(ratio,cap*Math.max(0,Math.min(1,scale)));}
