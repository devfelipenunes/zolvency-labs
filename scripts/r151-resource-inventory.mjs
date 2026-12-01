// Read-only exact-image inventory and decoder transport estimates.
import {readFile,readdir,mkdir,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';import {gzipSync,brotliCompressSync} from 'node:zlib';import assert from 'node:assert/strict';
const dir='public/models/facility',out='artifacts/resource-efficiency',groups=new Map(),models=[];
const sha=b=>createHash('sha256').update(b).digest('hex');
for(const file of (await readdir(dir)).filter(f=>f.endsWith('.glb')).sort()){
 const b=await readFile(dir+'/'+file);assert.equal(b.readUInt32LE(0),0x46546c67);const jsonLength=b.readUInt32LE(12),j=JSON.parse(b.subarray(20,20+jsonLength).toString('utf8').trim()),bin=28+jsonLength;
 let bytes=0;for(const [i,image] of (j.images??[]).entries()){const v=j.bufferViews?.[image.bufferView];if(!v||v.buffer!==0)continue;const start=bin+(v.byteOffset??0),end=start+v.byteLength;assert.ok(end<=b.length);const data=b.subarray(start,end),hash=sha(data),row=groups.get(hash)??{hash,bytes:data.length,mime:image.mimeType,uses:[]};row.uses.push({file,image:i});groups.set(hash,row);bytes+=data.length;}models.push({file,bytes:b.length,imageBytes:bytes});
}
const duplicates=[...groups.values()].filter(g=>g.uses.length>1),mobileFiles=['hangar-low.glb','server-room-low.glb','straight-low.glb','corridor-door-low.glb','bridge-low.glb','button-panel.glb','rooftop-cable-tray-lod2.glb','reactor-room.glb','quantum-computer.glb'];
const mobileDuplicates=duplicates.map(g=>({...g,uses:g.uses.filter(x=>mobileFiles.includes(x.file))})).filter(g=>g.uses.length>1);
const decoders=[];for(const file of ['basis_transcoder.js','basis_transcoder.wasm']){const b=await readFile('public/models/basis/'+file);decoders.push({file,bytes:b.length,gzip:gzipSync(b).length,brotli:brotliCompressSync(b).length});}
const report={models,duplicates,mobileDuplicates,duplicateBytesUpperBound:mobileDuplicates.reduce((n,g)=>n+g.bytes*(g.uses.length-1),0),decoders,note:'Exact embedded image byte equality only; savings exclude JSON, requests and alignment overhead. Compression sizes are offline estimates, not CDN transfer evidence.'};await mkdir(out,{recursive:true});await writeFile(out+'/inventory.json',JSON.stringify(report,null,2));console.log('RESOURCE_EFFICIENCY',JSON.stringify(report));
