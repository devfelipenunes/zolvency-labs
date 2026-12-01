// Existing local subject-lighting envelope, isolated hybrid candidate.
export function hybridSubjectLighting(search=''){const q=new URLSearchParams(search);return q.get('hybrid')==='1'&&q.get('hybrid-light')!=='control'&&q.get('lighting')!=='control'&&q.get('look')!=='day'&&q.get('perf')!=='legacy';}
