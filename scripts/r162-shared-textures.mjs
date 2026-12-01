// Exact-byte externalization of the three audited shared KTX2 textures.
// Preserve GLB bufferView indices, all geometry and compressed stream bytes.
import {readFile,writeFile,mkdir} from 'node:fs/promises';import {createHash} from 'node:crypto';import assert from 'node:assert/strict';
const src='public/models/facility/',out='public/models/derived/',reportDir='artifacts/shared-textures';
await mkdir(out,{recursive:true});await mkdir(reportDir,{recursive:true});
const hash=b=>createHash('sha256').update(b).digest('hex');
const allowed=new Set(['24bfb1bda38b9b76c2a9958feb1b927875444279f06bda80d8b88d3b73d6fa5a','2b6887fe548315944821b78247f402c9d656931944eff5cce651df238664752a','f44095dfdff3c7765793ea838856ecad802bdd330b8e6b40cc05b42727f55ce6']);
const files=['hangar-low.glb','bridge-low.glb','corridor-door-low.glb'],rows=[],shared=new Map();
for(const file of files){
 const raw=await readFile(src+file),n=raw.readUInt32LE(12);assert.equal(raw.readUInt32LE(0),0x46546c67);assert.equal(raw.readUInt32LE(4),2);assert.equal(raw.readUInt32LE(16),0x4e4f534a);assert.equal(raw.readUInt32LE(n+24),0x004e4942);
 const j=JSON.parse(raw.subarray(20,20+n).toString().trim()),original=structuredClone(j),bin=raw.subarray(n+28);assert.equal(j.buffers.length,1);assert.ok(!j.buffers[0].uri);
 const removed=new Map(),ranges=[],allRefs=new Map();
 function scan(o){if(!o||typeof o!=='object')return;for(const [k,v] of Object.entries(o)){if(k==='bufferView'&&Number.isInteger(v))allRefs.set(v,(allRefs.get(v)??0)+1);else scan(v);}}scan(j);
 for(const image of j.images??[]){const idx=image.bufferView,v=j.bufferViews[idx];if(!v||image.mimeType!=='image/ktx2'||v.buffer!==0||v.extensions)continue;const start=v.byteOffset??0,end=start+v.byteLength,data=bin.subarray(start,end),digest=hash(data);if(!allowed.has(digest))continue;
 assert.equal(allRefs.get(idx),1);assert.equal(start%4,0);assert.equal(data.length,v.byteLength);const cutEnd=start+Math.floor(v.byteLength/4)*4;assert.ok(cutEnd>start);
 const name='shared-'+digest+'.ktx2';await writeFile(out+name,data);shared.set(name,data.length);ranges.push({start,end:cutEnd});removed.set(idx,name);delete image.bufferView;image.uri=name;
 }
 assert.ok(ranges.length>0);ranges.sort((a,b)=>a.start-b.start);for(let i=1;i<ranges.length;i++)assert.ok(ranges[i-1].end<=ranges[i].start);
 const shift=(offset,length)=>{for(const r of ranges)assert.ok(offset+length<=r.start||offset>=r.end,'overlapping live view');return offset-ranges.reduce((sum,r)=>sum+(r.end<=offset?r.end-r.start:0),0);};
 const segments=[];let cursor=0;for(const r of ranges){segments.push(bin.subarray(cursor,r.start));cursor=r.end;}segments.push(bin.subarray(cursor));const compact=Buffer.concat(segments);
 for(const [i,v] of j.bufferViews.entries()){if(removed.has(i)){j.bufferViews[i]={buffer:0,byteOffset:0,byteLength:4};continue;}if(v.buffer===0){const old=v.byteOffset??0;v.byteOffset=shift(old,v.byteLength);assert.ok(compact.subarray(v.byteOffset,v.byteOffset+v.byteLength).equals(bin.subarray(old,old+v.byteLength)));}const e=v.extensions?.EXT_meshopt_compression;if(e?.buffer===0){const old=e.byteOffset??0;e.byteOffset=shift(old,e.byteLength);assert.ok(compact.subarray(e.byteOffset,e.byteOffset+e.byteLength).equals(bin.subarray(old,old+e.byteLength)));}}
 assert.deepEqual(j.nodes,original.nodes);assert.deepEqual(j.meshes,original.meshes);assert.deepEqual(j.materials,original.materials);assert.deepEqual(j.textures,original.textures);assert.deepEqual(j.samplers,original.samplers);assert.deepEqual(j.accessors,original.accessors);
 j.buffers[0].byteLength=compact.length;const json=Buffer.from(JSON.stringify(j)),pad=(4-json.length%4)%4,head=Buffer.alloc(20),bh=Buffer.alloc(8);
 head.writeUInt32LE(0x46546c67,0);head.writeUInt32LE(2,4);head.writeUInt32LE(20+json.length+pad+8+compact.length,8);head.writeUInt32LE(json.length+pad,12);head.writeUInt32LE(0x4e4f534a,16);bh.writeUInt32LE(compact.length,0);bh.writeUInt32LE(0x004e4942,4);
 const result=Buffer.concat([head,json,Buffer.alloc(pad,32),bh,compact]),digest=hash(result),name='shared-model-'+digest+'.glb';await writeFile(out+name,result);
 rows.push({source:file,file:name,sha256:digest,sourceBytes:raw.length,bytes:result.length,images:[...removed.values()]});
}
assert.equal(shared.size,3);const before=rows.reduce((n,r)=>n+r.sourceBytes,0),after=rows.reduce((n,r)=>n+r.bytes,0)+[...shared.values()].reduce((n,v)=>n+v,0);
const report={version:1,models:rows,shared:[...shared.entries()].map(([file,bytes])=>({file,bytes})),before,after,saved:before-after};assert.ok(after<before);await writeFile(out+'shared-texture-manifest.json',JSON.stringify(report));await writeFile(reportDir+'/report.json',JSON.stringify(report,null,2));console.log('SHARED_TEXTURES',JSON.stringify(report));
