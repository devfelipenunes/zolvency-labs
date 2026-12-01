// All variants preserve full asset readiness and existing dependency order.
export function assetConcurrency(search='',connection=null){
 const q=new URLSearchParams(search);if(q.get('hybrid')!=='1'||q.get('hybrid-perf')==='control'||q.get('asset-concurrency')!=='candidate')return 2;
 if(connection?.saveData||['slow-2g','2g'].includes(connection?.effectiveType))return 2;
 return 3;
}
