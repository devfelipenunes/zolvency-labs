// Read-only inventory: no source mutation, dependencies, or network.
import {readFile,readdir,mkdir,writeFile} from 'node:fs/promises';
import {gzipSync,brotliCompressSync,constants} from 'node:zlib';
import assert from 'node:assert/strict';
const dir='public/models/facility',out='artifacts/asset-audit';
const rows=[];
for(const name of (await readdir(dir)).filter(x=>x.endsWith('.glb')).sort()){
 const b=await readFile(dir+'/'+name);assert.equal(b.readUInt32LE(0),0x46546c67);assert.equal(b.readUInt32LE(4),2);assert.equal(b.readUInt32LE(8),b.length);
 const n=b.readUInt32LE(12);assert.equal(b.readUInt32LE(16),0x4e4f534a);assert.ok(n+20<=b.length);
 const j=JSON.parse(b.subarray(20,20+n).toString('utf8').trim());
 const imageViews=new Set((j.images??[]).map(i=>i.bufferView).filter(Number.isInteger));
 const imageBytes=[...imageViews].reduce((sum,v)=>sum+(j.bufferViews?.[v]?.byteLength??0),0);
 const geometryViews=(j.bufferViews??[]).map((v,i)=>({v,i})).filter(({i})=>!imageViews.has(i));
 const meshoptBytes=geometryViews.reduce((sum,{v})=>sum+(v.extensions?.EXT_meshopt_compression?.byteLength??0),0);
 const ktxImages=(j.images??[]).filter(i=>i.mimeType==='image/ktx2').length;
 const primitives=(j.meshes??[]).flatMap(m=>m.primitives??[]);
 rows.push({name,bytes:b.length,jsonBytes:n,embeddedImageBytes:imageBytes,images:j.images?.length??0,externalImages:(j.images??[]).filter(i=>i.uri&&!i.uri.startsWith('data:')).length,ktxImages,meshoptBytes,extensions:j.extensionsUsed??[],nodes:j.nodes?.length??0,namedNodes:(j.nodes??[]).map(x=>x.name).filter(Boolean),meshes:j.meshes?.length??0,primitives:primitives.length,materials:j.materials?.length??0,gzipBytes:gzipSync(b,{level:9}).length,brotliBytes:brotliCompressSync(b,{params:{[constants.BROTLI_PARAM_QUALITY]:5}}).length});
}
assert.ok(rows.length>0);await mkdir(out,{recursive:true});await writeFile(out+'/inventory.json',JSON.stringify(rows,null,2));console.log('ASSET_AUDIT',JSON.stringify(rows.sort((a,b)=>b.bytes-a.bytes).map(({namedNodes,...r})=>r)));
