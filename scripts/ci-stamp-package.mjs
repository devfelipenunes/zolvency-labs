import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const hash=b=>createHash('sha256').update(b).digest('hex');
assert.match(process.env.GITHUB_SHA??'',/^[a-f0-9]{40}$/);
assert.ok(process.env.GITHUB_RUN_ID);
await mkdir('ci-input',{recursive:true});
const lock=await readFile('package-lock.json'),inventory=await readFile('artifacts/release-preview/inventory.json');
await writeFile('ci-input/build.json',JSON.stringify({commit:process.env.GITHUB_SHA,run:process.env.GITHUB_RUN_ID,lockSha256:hash(lock),inventorySha256:hash(inventory)},null,2));
