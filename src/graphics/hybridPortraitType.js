// R89's portrait Quantum pilot, rebased without replacing the existing finale grade.
export function hybridPortraitType(search=''){const q=new URLSearchParams(search);return q.get('hybrid')==='1'&&q.get('type-portrait')!=='control'&&q.get('type-art')!=='control';}
export function hybridPortraitFrame(baseFrame,index,aspect,x=0,y=0){const f=baseFrame(index,aspect,x,y);if(index!==5||aspect>=1)return f;return {...f,y:Math.max(-.44,Math.min(-.34,f.y-.12)),halfHeight:.32};}
