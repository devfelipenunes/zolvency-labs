# V1 entry seam — P07–P12 closeout experiment

Source reference PR #274, 6e76cbb45efee3f84468609752c73c2e85cf1cc4. The previous CSS uses --ready-mix for opacity, but applies its full authored title translation and scale as soon as data-live becomes true. In a local Chromium isolated DOM fixture with the exact approved PR #270 compiled CSS and proposed candidate rules, entry-copy=.2, entry-progress=.5: reference title immediately jumps -19.2px and scale 1.028, body moves +9.6px while opacity remains 1. Candidate immediate translation 0px, scale 1, body 0px. All four viewport comparisons (320/390/430/1280px) passed; final transforms match reference (-19.2px, 1.028, +9.6px), intermediate translation tracks readiness. This is actual browser CSS evidence, not full WebGL or physical-device evidence.

Implementation: explicit &entry-seam=candidate, independently rollback-safe. Multiply authored motion by --ready-mix, preserving 360ms fade, endpoints, scroll geometry and full GPU admission. No new assets, textures, renderer, or dependencies. Added compiled-CSS browser check to existing v1_editorial job; no additional runners. Unit test for flag controls.

P07: network/preflight comparison remains PR #274, do not infer speedup before results. P08/P09: remove readiness-induced typography jump; actual 2D/3D composition and live trace still need review. P10: four viewport isolated CSS comparison plus inherited forward/reverse coverage pending. P11: inherited local/limited network comparisons. P12: retain candidate only after qualifying full integrated build; no Vercel or production changes.

Route: /?hybrid=1&release-preview=candidate&entry-seam=candidate
Independent flags entry-flow and hybrid-intent-prefetch remain experimental; do not enable automatically. No new full matrix triggered while #273/#274 are running, to avoid duplicate runner load. 
