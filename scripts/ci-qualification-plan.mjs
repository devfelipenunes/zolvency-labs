import {spawnSync} from 'node:child_process';
import {readFile,appendFile} from 'node:fs/promises';
export function chooseQualification(paths,{baseRef='',manual=false}={}){
 if(manual||baseRef==='main'||!Array.isArray(paths)||!paths.length)return 'full';
 return paths.every(p=>/^(?:docs\/[^\0]+|tests\/[^\0]+|README\.md|CHANGELOG\.md)$/.test(p))?'quick':'full';
}
if(process.argv[1]&&import.meta.url===new URL('file://'+process.argv[1]).href){
 let tier='full',paths=null;try{const event=JSON.parse(await readFile(process.env.GITHUB_EVENT_PATH,'utf8')),pr=event.pull_request;if(pr&&/^[a-f0-9]{40}$/.test(pr.base.sha)&&/^[a-f0-9]{40}$/.test(pr.head.sha)){const r=spawnSync('git',['diff','--no-renames','--name-only','-z',pr.base.sha+'...'+pr.head.sha],{encoding:'utf8',maxBuffer:8*1024*1024});if(r.status===0){paths=r.stdout.split('\0').filter(Boolean);tier=chooseQualification(paths,{baseRef:pr.base.ref});}}}catch(e){console.warn('Defaulting to full qualification:',e.message);}
 if(process.env.GITHUB_OUTPUT)await appendFile(process.env.GITHUB_OUTPUT,'tier='+tier+'\n');
 if(process.env.GITHUB_STEP_SUMMARY)await appendFile(process.env.GITHUB_STEP_SUMMARY,'## Qualification plan\n\nTier: **'+tier+'**. Changed files: '+(paths?.length??'unknown')+'. Quick is never a release qualification.\n');
 console.log('CI_PLAN',JSON.stringify({tier,changed:paths?.length??null}));
}
