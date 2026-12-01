// Restrict a CPU-side candidate to invisible root descendants, never visible motion.
export function hiddenMotionEnabled(search='',mobile=false){const q=new URLSearchParams(search);return mobile&&q.get('hybrid')==='1'&&q.get('hidden-motion')==='candidate'&&q.get('hybrid-perf')!=='control'&&!q.has('diagnostics');}
export function visibleMotionNode(node){for(let n=node;n;n=n.parent)if(n.visible===false)return false;return true;}
// Drain each ownership set, including late asynchronous loads. Duplicate references
// inside a set are disposed once, and a later drain only sees newly collected objects.
export function drainResources(...sets){let count=0;for(const set of sets){for(const resource of set){set.delete(resource);resource.dispose();count++;}}return count;}
