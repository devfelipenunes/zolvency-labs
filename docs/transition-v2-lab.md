# Transition Engine V2 — R1 visual laboratory
Three original opt-in prototypes inside existing Three.js Stage; no external code/assets imported.
- portal: architectural screen-space aperture over existing live renderer (not a true mesh portal or second scene).
- match: eliminate independent CSS poster zoom, keep camera at origin before story begins. Pixel/pose alignment with the reference still needs calibration; not a proven DOM/WebGL match.
- sequence: prepare existing Stage during editorial hero without blocking navigation, expose a resident live background when ready, suspend render queue until approach. No extra context intended; verify in browser.
Reference techniques: https://www.curtainsjs.com/plane-class.html (DOM geometry); https://github.com/pmndrs/drei-vanilla (portal); https://github.com/JosephASG/codrops-cinematic-scroll-animations (scroll-driven camera); https://github.com/codrops/SeamTransitions (seam effects).
Routes on preview: /?hybrid=1&release-preview=candidate&v1-preview=candidate&transition-v2=portal (match / sequence similarly). Remove transition-v2 for reference; hybrid-perf=control for global rollback.
R1: visual variants and pure scroll-envelope tests. R2: browser comparison at 390/1280, real frame samples, readiness latency, screenshots, rapid scroll/reversal, context count, failure and reading mode. R3: camera calibration / shared frame controller, physical devices, human review, choose one winner. Do not promote any variant without evidence. No main changes.

## R2 — selection
Owner visually approved sequence. Ordinary root now selects sequence; explicit legacy and reference URLs remain. Focused test checks idle hero, same renderer at entry, five forward/reverse positions, one live WebGL context, disposal at research. Previous comparison capture timed out; no benchmark winner claimed. Keep other pilots explicit; physical validation outstanding.
