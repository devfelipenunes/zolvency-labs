// R146–R147: an actual fenced Origin frame is an inert poster, never live
// admission. Keep the existing reading mode and native scrolling intact.
export function progressivePreviewEnabled(search='',mobile=false){const q=new URLSearchParams(search);return mobile&&q.get('hybrid')==='1'&&q.get('hybrid-perf')!=='control'&&q.get('origin-preflight')==='candidate'&&q.get('origin-preview')==='candidate'&&!q.has('diagnostics');}
export function previewAdmission({enabled=false,fenced=false,narrativeReady=false,captured=false,disposed=false}={}){return enabled===true&&fenced===true&&narrativeReady===true&&captured===true&&!disposed;}
export function captureOriginFrame(canvas,createCanvas=()=>document.createElement('canvas')){const image=createCanvas();image.width=canvas.width;image.height=canvas.height;const context=image.getContext('2d');if(!context||!image.width||!image.height)return null;context.drawImage(canvas,0,0);return image;}
