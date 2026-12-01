// Isolated experimental gates. Never change the default startup contract.
const query=s=>new URLSearchParams(s);
export function pilotEnabled(search,key){const q=query(search);return q.get('hybrid')==='1'&&q.get('hybrid-perf')!=='control'&&q.get(key)==='candidate';}
export function derivedQuantumVariant(search){const q=query(search),v=q.get('quantum-variant');return q.get('hybrid')==='1'&&q.get('hybrid-perf')!=='control'&&['meshopt','webp'].includes(v)?v:null;}
export function derivedQuantumPath(manifest,variant){const row=manifest?.version===1&&Array.isArray(manifest.variants)?manifest.variants.find(x=>x.variant===variant):null;return row&&/^[a-f0-9]{64}$/.test(row.sha256)&&row.file==='quantum-'+row.sha256+'.glb'?row.file:null;}
export function stageDependencies(facility,setMember,reactor){return Object.fromEntries([['origin',0],['security',.625],['quantum',.935],['finale',.992]].map(([name,p])=>[name,facility.filter(s=>setMember(s.id,p,reactor)).map(s=>s.id)]));}
export function stageAssetReadiness(deps,loaded){return Object.fromEntries(Object.entries(deps).map(([k,ids])=>[k,ids.length>0&&ids.every(id=>loaded.has(id))]));}

// Pure admission contract for future staged presentation. The engine still
// uses full preparation; only the shadow state is observed in this round.
export function stagePresentationAllowed({assetReady=false,texturesReady=false,shadersReady=false,fenced=false,narrativeReady=false,presentationReady=false}={}){return assetReady===true&&texturesReady===true&&shadersReady===true&&fenced===true&&narrativeReady===true&&presentationReady===true;}
