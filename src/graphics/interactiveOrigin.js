// Only the small Origin range is admitted by a completed, fenced preflight.
export function interactiveOriginEnabled(search='',mobile=false){const q=new URLSearchParams(search);return mobile&&q.get('hybrid')==='1'&&q.get('origin-preflight')==='candidate'&&q.get('origin-live')==='candidate'&&q.get('hybrid-perf')!=='control'&&!q.has('diagnostics');}
export function originFrameAllowed({active=false,progress=NaN,hidden=false,disposed=false}={}){return active===true&&!hidden&&!disposed&&Number.isFinite(progress)&&progress>=0&&progress<=.035;}
