import {spawnSync} from 'node:child_process';import {mkdir,writeFile,appendFile} from 'node:fs/promises';
const out='artifacts/dependency-audit';await mkdir(out,{recursive:true});
const result=spawnSync('npm',['audit','--omit=dev','--json'],{encoding:'utf8',timeout:120000,maxBuffer:8*1024*1024});
let report;try{report=JSON.parse(result.stdout);}catch{report=null;}
const counts=report?.metadata?.vulnerabilities;const valid=counts&&['critical','high','moderate','low','info','total'].every(k=>Number.isInteger(counts[k])&&counts[k]>=0);
const status=!valid||report.error||result.error?'unavailable':counts.high+counts.critical>0?'blocked':'passed';
await writeFile(out+'/report.json',JSON.stringify({status,counts:counts??null,details:report??null,exitCode:result.status,scope:'production dependency audit; development toolchain not covered'},null,2));
if(process.env.GITHUB_STEP_SUMMARY)await appendFile(process.env.GITHUB_STEP_SUMMARY,'## Production dependency audit\n\nStatus: '+status+'; counts: '+JSON.stringify(counts??null)+'\n');
console.log('CI_DEPENDENCY_AUDIT',JSON.stringify({status,counts:counts??null}));if(status!=='passed')process.exitCode=1;
