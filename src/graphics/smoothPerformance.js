// Isolated performance audition; existing release and explicit rollback stay unchanged.
export function smoothPerfEnabled(search=''){const q=new URLSearchParams(search);return q.get('hybrid')==='1'&&q.get('smooth-perf')==='candidate'&&q.get('hybrid-perf')!=='control'&&!q.has('diagnostics');}
// Recovery resolution is reserved for settled reading, not repeated framebuffer
// allocation when scrubbing through a sequence of chapter holds.
export function settledReading({reading=false,preparing=false,pending=false,progress,target}={}){return reading&&!preparing&&!pending&&Number.isFinite(progress)&&Number.isFinite(target)&&Math.abs(progress-target)<.00015;}
export function warmPause(enabled,drawn,baseline=30){return enabled&&!drawn?0:baseline;}
// Do not descend into invisible subtrees. With standard Three objects this
// produces the same eligible hits as recursive raycast followed by visibility filtering.
export function visibleRayNodes(roots){const nodes=[];for(const root of roots)root.traverseVisible(o=>nodes.push(o));return nodes;}
