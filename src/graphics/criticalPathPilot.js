// R129: only shared, self-contained corridor GLBs; independent scene parses.
// Explicit experiment. Retain at most one source buffer per allowed file.
export function sharedCorridorEnabled(search=''){const q=new URLSearchParams(search);return q.get('hybrid')==='1'&&q.get('shared-corridor')==='candidate'&&q.get('hybrid-perf')!=='control';}
export function createSharedCorridorBytes(fetcher=fetch){
 const controller=new AbortController(),cache=new Map();let closed=false;
 return {async take(url){if(closed||!/(?:^|\/)straight(?:-low)?\.glb$/.test(url))return null;
  if(!cache.has(url)){const pending=Promise.resolve().then(()=>fetcher(url,{signal:controller.signal,credentials:'same-origin'})).then(r=>r.ok?r.arrayBuffer():null).catch(()=>null);cache.set(url,pending);}
  const pending=cache.get(url),bytes=await pending;if(!bytes){if(cache.get(url)===pending)cache.delete(url);return null;}return closed?null:bytes.slice(0);
 },dispose(){closed=true;controller.abort();cache.clear();}};
}
// R128: shorten only artificial pauses after compile-only views, never the
// compile, draw, GPU fence, or texture preparation itself.
export function warmYieldMs(search='',drawn=true){const q=new URLSearchParams(search);return q.get('hybrid')==='1'&&q.get('warm-yield')==='candidate'&&q.get('hybrid-perf')!=='control'&&!drawn?0:30;}
