import {readFile} from 'node:fs/promises';import {createHash} from 'node:crypto';import assert from 'node:assert/strict';
const base='public/models/derived/',manifest=JSON.parse(await readFile(base+'quantum-manifest.json','utf8'));
const sha=b=>createHash('sha256').update(b).digest('hex');
assert.equal(manifest.version,1);
const expected={meshopt:'704759a12f48ee54a942b2b3bbaba375ed8946f7d8caedb50bd54cd67498f4c0',webp:'b821c0f960d5ca091091ecd425a71796641c1291b06517481c48241087a73fcf'};
const source=sha(await readFile('public/models/facility/quantum-computer.glb'));assert.equal(source,'ae08d86c1ceb5d182358041196fa036289e16cc69dd07e86cf1ad846376a3238');
for(const [variant,digest] of Object.entries(expected)){const row=manifest.variants.find(x=>x.variant===variant);assert.equal(row.sha256,digest);assert.equal(row.sourceSha256,source);assert.equal(row.file,'quantum-'+digest+'.glb');const b=await readFile(base+row.file);assert.equal(sha(b),digest);assert.equal(b.length,row.bytes);assert.equal(row.triangles,19338);}
console.log('R149 verified approved CI-derived byte hashes; visual approval remains independent.');
