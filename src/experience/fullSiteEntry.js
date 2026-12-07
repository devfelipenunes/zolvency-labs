// Explicit pilot only: full 3D preparation before unlocking the editorial site.
export const fullEntryDeadlineMs=35000;
export function fullSiteEntryAllowed({search='',hash='',reduced=false,saveData=false,effectiveType=''}={}){
 const q=new URLSearchParams(search);return q.get('hybrid')==='1'&&['complete','adaptive'].includes(q.get('site-entry'))&&q.get('hybrid-perf')!=='control'&&q.get('renderer')!=='canvas'&&q.get('startup')!=='progressive'&&!q.has('diagnostics')&&!reduced&&!saveData&&!['slow-2g','2g'].includes(effectiveType)&&(!hash||hash==='#top');
}
export function fullEntryReady(status,late=false){return status?.phase==='ready'&&!late;}

// Opt-in bounded loader: after the budget, unlock editorial without aborting the resident engine.
export const adaptiveEntryBudgetMs=5000;
export function adaptiveSiteEntry(search=''){return new URLSearchParams(search).get('site-entry')==='adaptive';}
