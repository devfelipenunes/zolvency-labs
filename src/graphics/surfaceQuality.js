import {cleanGraphicsEnabled} from './cleanGraphics.js';
export const surfaceQualityEnabled=(search='')=>cleanGraphicsEnabled(search)&&new URLSearchParams(search).get('surface-quality')==='candidate';
// Preserve the authored gold cryostat, its supporting room and all glass.
// Treat named opaque materials only; never synthesize texture details.
export function refineSurface(m,id,original){const name=(m.name??'').toLowerCase();if(!m.isMeshStandardMaterial||!m.color||['quantum','reactor-room'].includes(id)||/glass|transparent|holo/.test(name)||m.transmission>0||m.transparent)return null;
 if(id==='servers'&&/led|glow/.test(name)){m.emissiveIntensity=Math.min(m.emissiveIntensity??0,.95);return 'indicator';}
 if(id==='bridge'&&/screen/.test(name)){m.emissiveIntensity=Math.min(m.emissiveIntensity??0,.72);return 'screen';}
 if(/light|glow|led|screen/.test(name))return null;
 const rough=Number.isFinite(m.roughness)?m.roughness:.5;
 if(/floor|deck/.test(name)){m.roughness=Math.max(rough,.80);if(Number.isFinite(m.envMapIntensity))m.envMapIntensity*=.78;return 'floor';}
 if(/steel|metal|alumini|aluminu|rack|frame|rail|trim|panel/.test(name)){m.roughness=Math.max(.38,Math.min(.76,rough));if(original.color)m.color.lerp(original.color,.12);return 'metal';}
 if(/wall|ceiling|concrete/.test(name)){m.roughness=Math.max(.76,rough);if(original.color)m.color.lerp(original.color,.10);return 'architecture';}
 return null;
}
// Higher anisotropy on selected existing mipmapped texture maps; no extra bytes.
export function sharpenSurfaceMaps(m,kind,max,mobile){if(!['floor','metal','architecture'].includes(kind))return 0;let n=0;for(const t of new Set([m.map,m.normalMap].filter(Boolean))){if(!t.isTexture||t.generateMipmaps===false&&!t.mipmaps?.length)continue;const next=Math.min(mobile?6:12,max);if(next>t.anisotropy){t.anisotropy=next;t.needsUpdate=true;n++;}}return n;}
export function practicalGain(name){return name==='server-front'?.82:name==='server-overhead'?.91:name==='operations-ceiling'?.92:1;}
export function surfaceAOSamples(mobile){return mobile?8:6;}
