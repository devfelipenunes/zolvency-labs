// Bounded experiments retain readiness, dependency order and the default of two.
export function assetConcurrency(search='',connection=null){
 const q=new URLSearchParams(search),mode=q.get('asset-concurrency');
 if(q.get('hybrid')!=='1'||q.get('hybrid-perf')==='control'||!['candidate','four'].includes(mode))return 2;
 if(connection?.saveData||['slow-2g','2g'].includes(connection?.effectiveType))return 2;
 return mode==='four'?4:3;
}
