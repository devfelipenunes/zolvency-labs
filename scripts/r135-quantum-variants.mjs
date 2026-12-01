// Offline source asset; pinned CLI runs in isolated CI, never in normal build.
import {readFile,writeFile,mkdir,copyFile} from 'node:fs/promises';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const root='public/models/facility',out='artifacts/quantum-variants',src=root+'/quantum-computer.glb';
await mkdir(out,{recursive:true});await mkdir('public/models/derived',{recursive:true});
const hash=b=>createHash('sha256').update(b).digest('hex');
const parse=b=>{assert.equal(b.readUInt32LE(0),0x46546c67);assert.equal(b.readUInt32LE(4),2);assert.equal(b.readUInt32LE(8),b.length);return JSON.parse(b.subarray(20,20+b.readUInt32LE(12)).toString('utf8').trim());};
const original=await readFile(src),source=parse(original);
function run(args){const r=spawnSync('npx',['--yes','--package=@gltf-transform/cli@4.5.1','gltf-transform',...args],{stdio:'inherit'});if(r.status!==0)throw Error('transform failed: '+args[0]);}
const mesh=out+'/quantum-meshopt.glb',webp=out+'/quantum-meshopt-webp.glb';
run(['meshopt',src,mesh,'--level','medium']);
// Texture conversion must precede geometry compression: the CLI decodes existing Meshopt streams.
const textured=out+'/quantum-webp-intermediate.glb';
run(['webp',src,textured,'--slots','baseColor']);
run(['meshopt',textured,webp,'--level','medium']);
const named=j=>(j.nodes??[]).map(n=>n.name).filter(Boolean).sort();
const triangles=j=>(j.meshes??[]).flatMap(m=>m.primitives??[]).reduce((s,p)=>s+(j.accessors[p.indices??p.attributes.POSITION]?.count??0)/3,0);
const rows=[];
for(const [variant,file] of [['meshopt',mesh],['webp',webp]]){
 const b=await readFile(file),j=parse(b);
 assert.ok(named(source).every(n=>named(j).includes(n)),'source node names retained');
 assert.equal(triangles(j),triangles(source),'no simplification or triangle loss');
 assert.ok(j.extensionsUsed?.includes('EXT_meshopt_compression'),'meshopt required in candidate');
 assert.equal(j.images?.length,source.images?.length,'texture count');
 const digest=hash(b),name='quantum-'+digest+'.glb';await copyFile(file,'public/models/derived/'+name);
 rows.push({variant,file:name,bytes:b.length,sha256:digest,extensions:j.extensionsUsed,nodes:named(j),triangles:triangles(j),sourceBytes:original.length,sourceSha256:hash(original)});
}
await writeFile('public/models/derived/quantum-manifest.json',JSON.stringify({version:1,variants:rows}));
await writeFile(out+'/report.json',JSON.stringify(rows,null,2));console.log('QUANTUM_VARIANTS',JSON.stringify(rows));
