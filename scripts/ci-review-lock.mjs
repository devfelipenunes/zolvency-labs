import {readFile,writeFile} from 'node:fs/promises';import {createHash} from 'node:crypto';import assert from 'node:assert/strict';
const raw=await readFile('lock-review/package-lock.json'),stamp=JSON.parse(await readFile('lock-review/ci-input/build.json','utf8'));
const hash=createHash('sha256').update(raw).digest('hex');
assert.equal(hash,'6e73b5f528550be69756cdc01fc4e8016f62efe1ebec42c749532fc0abe49e1c');assert.equal(stamp.lockSha256,hash);assert.equal(stamp.run,'46572477768');
const lock=JSON.parse(raw),pkg=JSON.parse(await readFile('package.json','utf8'));assert.equal(lock.lockfileVersion,3);assert.deepEqual(lock.packages[''].dependencies,pkg.dependencies);assert.deepEqual(lock.packages[''].devDependencies,pkg.devDependencies);assert.deepEqual(lock.packages[''].engines,pkg.engines);
for(const [name,p] of Object.entries(lock.packages)){if(!name)continue;assert.ok(p.resolved?.startsWith('https://registry.npmjs.org/'),name);assert.match(p.integrity??'',/^sha512-/);}
await writeFile('package-lock.json',raw);const encoded=raw.toString('base64');for(let i=0;i<encoded.length;i+=2000)console.log('CI_LOCK_CHUNK '+(i/2000)+' '+encoded.slice(i,i+2000));console.log('CI_REVIEWED_LOCK',JSON.stringify({sha256:hash,entries:Object.keys(lock.packages).length-1,sourceRun:stamp.run}));
