// Isolated origin preflight experiment, not permission to reveal a partial scene.
export function originPreflightEnabled(search='',mobile=false){const q=new URLSearchParams(search);return mobile&&q.get('hybrid')==='1'&&q.get('hybrid-perf')!=='control'&&q.get('origin-preflight')==='candidate'&&!q.has('diagnostics');}
export function originDependenciesReady(ids,roots){return Array.isArray(ids)&&ids.length>0&&ids.every(id=>roots.has(id));}
export function stageTextureInventory(ids,roots){const textures=new Set();for(const id of ids){const root=roots.get(id);if(!root)throw Error('missing origin root: '+id);root.traverse(o=>{for(const m of (Array.isArray(o.material)?o.material:[o.material]))if(m)for(const t of Object.values(m))if(t?.isTexture)textures.add(t);});}return [...textures];}
