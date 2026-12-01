import {readFile,readdir,lstat} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const sha=b=>createHash('sha256').update(b).digest('hex');
const build=JSON.parse(await readFile('ci-input/build.json','utf8'));
assert.equal(build.commit,process.env.GITHUB_SHA,'artifact must belong to the checked-out CI revision');
assert.equal(build.run,process.env.GITHUB_RUN_ID,'artifact must belong to this workflow run');
assert.equal(sha(await readFile('package-lock.json')),build.lockSha256,'dependency lock must match producer');
const bytes=await readFile('artifacts/release-preview/inventory.json');
assert.equal(sha(bytes),build.inventorySha256,'inventory identity');
const inventory=JSON.parse(bytes),expected=new Map();
for(const row of inventory.files){assert.ok(typeof row.file==='string'&&row.file.split('/').every(s=>s&&s!=='.'&&s!=='..')&&!row.file.includes('\\'));assert.ok(!expected.has(row.file));expected.set(row.file,row);}
let total=0;
async function walk(dir,rel=''){for(const entry of await readdir(dir,{withFileTypes:true})){const p=dir+'/'+entry.name,name=rel+entry.name;assert.ok(!entry.isSymbolicLink(),'unexpected symbolic link');if(entry.isDirectory())await walk(p,name+'/');else{assert.ok((await lstat(p)).isFile());const row=expected.get(name);assert.ok(row,'unexpected file '+name);const b=await readFile(p);assert.equal(b.length,row.bytes,name);assert.equal(sha(b),row.sha256,name);total+=b.length;expected.delete(name);}}}
await walk('dist');assert.equal(expected.size,0,'missing inventory files');assert.equal(total,inventory.totalBytes);
console.log('CI_PACKAGE_VERIFIED',JSON.stringify({commit:build.commit,files:inventory.files.length,totalBytes:total,inventorySha256:build.inventorySha256}));
