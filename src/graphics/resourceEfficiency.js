// Experimental scheduling and diagnostic-only admission. The live renderer
// still requires full preflight; no readiness is inferred from downloaded bytes.
export function resourcePilot(search='',key){const q=new URLSearchParams(search);return q.get('hybrid')==='1'&&q.get('hybrid-perf')!=='control'&&q.get(key)==='candidate';}
export function resourceStage(p){return !Number.isFinite(p)||p<0||p>1?null:p<.51?'origin':p<.81?'security':p<.965?'quantum':'finale';}
export function prioritizeAsset(spec,baseScore,target,deps){const stage=resourceStage(target);return baseScore-(stage&&deps[stage]?.includes(spec.id)?1000:0);}
export function prospectiveCameraAdmission(progress,originFence,fullReady){if(!Number.isFinite(progress)||progress<0||progress>1)return false;if(fullReady===true)return true;return progress<=.035&&originFence===true;}
export function resourceMemoryInventory(roots){
 const buffers=new Set(),textures=new Set(),sources=new Set();let geometryBytes=0,compressedMipBytes=0,uncompressedPixelEstimate=0;
 for(const root of roots.values())root.traverse(o=>{const g=o.geometry;if(g)for(const a of [g.index,...Object.values(g.attributes??{})]){const b=(a?.isInterleavedBufferAttribute?a.data?.array:a?.array)?.buffer;if(b&&!buffers.has(b)){buffers.add(b);geometryBytes+=b.byteLength;}}
 for(const m of (Array.isArray(o.material)?o.material:[o.material]))if(m)for(const t of Object.values(m)){if(!t?.isTexture||textures.has(t))continue;textures.add(t);if(t.source)sources.add(t.source);if(t.isCompressedTexture){for(const mip of t.mipmaps??[])compressedMipBytes+=mip.data?.byteLength??0;}else{const image=t.image;if(Number.isFinite(image?.width)&&Number.isFinite(image?.height))uncompressedPixelEstimate+=image.width*image.height*4;}}});
 return {geometryBytes,compressedMipBytes,uncompressedPixelEstimate,uniqueTextures:textures.size,uniqueSources:sources.size,note:'Geometry backing buffers and texture payload estimates; not measured VRAM or driver allocations.'};
}
