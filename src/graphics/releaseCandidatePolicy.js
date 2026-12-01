// R181/R184: conservative opt-in adaptive preparation. Do not infer bandwidth
// from user agent or promote staged preparation when no opportunity remains.
export function adaptivePreparationEnabled(search=''){const q=new URLSearchParams(search);return q.get('hybrid')==='1'&&q.get('adaptive-preflight')==='candidate'&&q.get('hybrid-perf')!=='control';}
export function shouldPrepareEarly({loaded,total,elapsedMs,connection=null,minimumWaitMs=1200}={}){
 if(!Number.isInteger(loaded)||!Number.isInteger(total)||loaded<0||total<=loaded||!Number.isFinite(elapsedMs)||elapsedMs<0)return false;
 if(connection?.saveData)return false;
 if(elapsedMs>=minimumWaitMs)return true;
 return ['slow-2g','2g','3g'].includes(connection?.effectiveType)&&elapsedMs>=300;
}
export function previewReleaseFlags(search='',mobile=false){const q=new URLSearchParams(search);if(q.get('hybrid')!=='1'||q.get('release-preview')!=='candidate'||q.get('hybrid-perf')==='control')return null;return {quantum:'meshopt',adaptive:mobile&&q.get('release-adaptive')==='candidate'};}
