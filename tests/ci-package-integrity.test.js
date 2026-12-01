import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,mkdir,writeFile,rm,symlink,readFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
const verifier=fileURLToPath(new URL('../scripts/ci-verify-package.mjs',import.meta.url));
const sha=b=>createHash('sha256').update(b).digest('hex');
const commit='a'.repeat(40),run='123456';
async function fixture(t){
 const cwd=await mkdtemp(join(tmpdir(),'zolvency-ci-'));t.after(()=>rm(cwd,{recursive:true,force:true}));
 for(const dir of ['dist/assets','ci-input','artifacts/release-preview'])await mkdir(join(cwd,dir),{recursive:true});
 const contents={'index.html':'<!doctype html>','assets/app.js':'console.log("verified");'},lock='{"lockfileVersion":3}';
 for(const [file,body] of Object.entries(contents))await writeFile(join(cwd,'dist',file),body);
 await writeFile(join(cwd,'package-lock.json'),lock);
 const files=Object.entries(contents).map(([file,body])=>({file,bytes:Buffer.byteLength(body),sha256:sha(body)}));
 const inventory={files,totalBytes:files.reduce((n,f)=>n+f.bytes,0)};
 const publish=async()=>{const bytes=JSON.stringify(inventory);await writeFile(join(cwd,'artifacts/release-preview/inventory.json'),bytes);await writeFile(join(cwd,'ci-input/build.json'),JSON.stringify({commit,run,lockSha256:sha(lock),inventorySha256:sha(bytes)}));};
 await publish();
 return {cwd,inventory,publish,exec:env=>spawnSync(process.execPath,[verifier],{cwd,encoding:'utf8',env:{...process.env,GITHUB_SHA:commit,GITHUB_RUN_ID:run,...env}})};
}
test('CI accepts matching immutable package',async t=>{const f=await fixture(t);assert.equal(f.exec().status,0);assert.match(f.exec().stdout,/CI_PACKAGE_VERIFIED/);});
for(const [name,mutate] of [
 ['wrong commit',async f=>({GITHUB_SHA:'b'.repeat(40)})],
 ['wrong run',async f=>({GITHUB_RUN_ID:'999'})],
 ['modified lock',async f=>{await writeFile(join(f.cwd,'package-lock.json'),'changed');}],
 ['modified inventory',async f=>{await writeFile(join(f.cwd,'artifacts/release-preview/inventory.json'),'{}');}],
 ['modified file',async f=>{await writeFile(join(f.cwd,'dist/index.html'),'changed');}],
 ['missing file',async f=>{await rm(join(f.cwd,'dist/index.html'));}],
 ['unexpected file',async f=>{await writeFile(join(f.cwd,'dist/extra.txt'),'extra');}],
 ['duplicate inventory path',async f=>{f.inventory.files.push(f.inventory.files[0]);await f.publish();}],
 ['traversal inventory path',async f=>{f.inventory.files[0].file='../index.html';await f.publish();}],
 ['symbolic link',async f=>{await rm(join(f.cwd,'dist/index.html'));await symlink('../package-lock.json',join(f.cwd,'dist/index.html'));}],
]){
 test('CI rejects '+name,async t=>{const f=await fixture(t),env=await mutate(f);assert.notEqual(f.exec(env).status,0,name);});
}
