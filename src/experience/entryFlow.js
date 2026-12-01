// Independent, reversible mobile/desktop entry experiments. No early GPU admission.
export function entryFlowEnabled(search=''){const q=new URLSearchParams(search);return q.get('hybrid')==='1'&&q.get('entry-flow')==='candidate'&&q.get('hybrid-perf')!=='control'&&q.get('hybrid-entrance')!=='control'&&!q.has('diagnostics');}
// Document-space bounds are stable across scroll. Invalidate on layout changes, not scroll.
export function createEntryBounds(read){let value=null,reads=0;return {get(){if(!value){value=read();reads++;}return value;},invalidate(){value=null;},reads:()=>reads};}
export function writeChanged(style,previous,name,value){const next=String(value);if(previous.get(name)===next)return false;style.setProperty(name,next);previous.set(name,next);return true;}

// Keep readiness-driven visual changes independent from network and layout experiments.
export function entrySeamEnabled(search=''){const q=new URLSearchParams(search);return q.get('hybrid')==='1'&&q.get('entry-seam')==='candidate'&&q.get('hybrid-perf')!=='control'&&q.get('hybrid-seam')!=='control'&&q.get('hybrid-entrance')!=='control'&&!q.has('diagnostics');}
