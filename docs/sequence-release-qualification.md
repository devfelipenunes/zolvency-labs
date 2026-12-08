# Sequence release qualification — P01–P08

Baseline production: fbf493306e2aebd8b8024e436e1711bb51174ef5. PR #293 is the provisional combined candidate; PR #294 isolates reverse-return. Production defaults unchanged.

## Prior evidence (software Chromium, not device performance)
- R3 (47920115347): all 5 jobs passed; Meshopt remains the reference. WebP has only 32,616 B smaller transfer; mobile limited startup is not materially better. Preserve visual quality; do not promote WebP by bytes alone.
- R5 (47920229549): 5/5 jobs passed, including 15 and 25 s artificial delay; prepared windows are safe, no unfinished quantum reveal.
- R6 (47923293333): adaptive held-hangar test unlocked at 5.281 s mobile and 5.227 s desktop; same stage, final GPU fence verified. Combined comparison desktop still failed one trial.
- R7 (47938049891): candidate mobile reverse 26–47 ms with same engine, no new model requests and zero idle frames. Desktop software candidate limited 10.483–18.821 s; local screenshot timed out. Control mobile limited failed before candidate.
- R4 (47920180696): desktop raster cap .75 candidate reduced limited full preparation from 34.021 to 30.771 s; not enough for release target; visual tradeoff remains unapproved.

## Gates
- P01: compare the new snap-before-wake path, 3 reverse cycles per viewport/network, actual rendered target within .01; record per-cycle latency, no additional assets, no offscreen frames, explicit reading-mode disposal. Goal <100 ms; software GPU may expose regression, do not waive it silently.
- P02: compare .75 desktop cap with full-quality reference; record GPU fence, compile and draw costs. No production promotion without visual inspection. Preserve authored lighting, models, narrative and camera rail.
- P03: adaptive loader (5 s timer, release editorial only, never expose unfinished 3D), verify blocked model, resident stage and fallback, accessibility and rollback.
- P04: compare captured screenshots at entry/quantum/finale and return for both widths; review image quality, typography and lighting. Capture timeout is a failure, not a visual pass.
- P05: selected composition: existing Meshopt/cache and Sequence, opt-in adaptive loader, staged preparation on mobile, return-resident and desktop raster pilot. No default changes pending qualification. Other pilots remain isolated unless measurements justify inclusion.
- P06: npm test + asset validation + build + viewport/network matrix + adaptive hold + combined return; inspect old production regression workflows before promotion.
- P07: physical iPhone Safari and desktop Chrome/Firefox, actual GPU, scroll down/up repeatedly, slow connection, reduced motion, reading mode, memory/context loss. Cannot replace with software CI.
- P08: after gates and visual/device review, promote selected flags, run final qualification on exact merged SHA, deploy and verify production. Roll back to previous deployment or hybrid-perf=control; retain explicit feature controls.

No claim of production speedup until deployment and verification.

## Final scope selection (2026-12-08)
- Single release PR #293 supersedes #288–#292 and #294; preserve their branches and CI evidence, do not merge the rejected experiments.
- Ordinary homepage selects retained return, adaptive entry and mobile progressive preflight. Explicit site-entry choices and existing rollback routes remain available. The .75 desktop raster remains opt-in because visual/device equivalence is unapproved; keep the reference resolution by default. Meshopt remains selected; four-way concurrency and fast injected CSS are not promoted.
- Prior integrated qualification 47958861425 passed 5/5. Closeout 47970757076 passed 14/16 matrix jobs and 100/100 reverse cycles (85 <100 ms). The two failures exposed live context retention on explicit reading-mode teardown. Fix forces context loss on adaptive/resident disposal; mobile requalification 147576560299 passed 3 teardown/recreate cycles, zero active contexts when off and exactly one when on.
- Final closeout now exercises the actual default homepage. The exact latest commit must pass CI, visual/physical validation and release review before merging to main. Prior results are historical evidence, not approval of later commits. No automatic merge or production publication before gates.
