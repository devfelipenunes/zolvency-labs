// Explicit mobile-only experiments. Global rollback and diagnostics retain the full reference.
export function cinematicPilot(search='',key,mobile=false){const q=new URLSearchParams(search);return mobile&&q.get('hybrid')==='1'&&q.get(key)==='candidate'&&q.get('hybrid-perf')!=='control'&&!q.has('diagnostics');}
const required=new Set([.055,.205,.405,.51,.625,.73,.81,.935,.965,.992]);
// Retain every chapter hold and each interior-set boundary present in the plan.
export function reduceEntryCompilePlan(plan,enabled=false){if(!enabled)return plan;return plan.filter(row=>row.draw||required.has(row.p));}
