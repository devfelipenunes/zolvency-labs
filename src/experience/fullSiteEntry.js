// Explicit pilot only: full 3D preparation before unlocking the editorial site.
export const fullEntryDeadlineMs=35000;
export function fullSiteEntryAllowed({search='',hash='',reduced=false,saveData=false,effectiveType=''}={}){
 const q=new URLSearchParams(search);return q.get('hybrid')==='1'&&q.get('site-entry')==='complete'&&q.get('hybrid-perf')!=='control'&&q.get('renderer')!=='canvas'&&q.get('startup')!=='progressive'&&!q.has('diagnostics')&&!reduced&&!saveData&&!['slow-2g','2g'].includes(effectiveType)&&(!hash||hash==='#top');
}
export function fullEntryReady(status,late=false){return status?.phase==='ready'&&!late;}
