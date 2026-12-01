# V1 performance and 2D-to-3D continuity

Baseline: PR #270 fully qualified 24/24 jobs and 296/296 unit tests; 36 cold starts. Selected Meshopt normal hybrid transfers 500358 B of JS and 2709001 B of models, medians 4573.2 ms local / 19794.8 ms limited. V1 integrated PR #273, run 46579768551: build, editorial, reading, recovery, browser compatibility and all startup/cinematic jobs passed at inspection; 20 jobs passed, eight visual jobs still running, no failures. A later local release median 6981 ms shows software runner variability; do not infer regression from unmatched cross-run medians.

## Parallel experiments (opt-in only)

1. Layout flow: `&entry-flow=candidate` caches portal/story/research document bounds; invalidates on ResizeObserver, resize, image load, font readiness and visual viewport resize. CSS writes and dataset updates are deduplicated. Native scroll remains sole geometry clock, same cinematicHandoff math and frame scheduling. No extra package. Unit coverage for cache invalidation and reverse writes. Exact global rollback preserved.
2. Network: `&hybrid-intent-prefetch=candidate` reuses existing audited bounded opening fetch after entry eligibility, overlapping engine import with hangar download. Retains existing guards for reading mode, hidden tab, Save-Data and slow-2g/2g. No new speculative GPU or full model preload.
3. Combined: both flags. Independent comparison against same-build Meshopt reference in local and limited network, three cold samples per condition, 24 samples across 8 conditions. Six additional jobs; two reference jobs reused.
4. Continuity: after complete readiness, sweep 13 native-scroll coordinates forward/reverse, check stage and poster availability, bounded camera lead, same cover on reverse, layout reads and writes, no duplicate hangar request. Existing V1 entry, native gestures, seven holds and exit gates remain. Full preflight and GPU fence retained; no progressive rendering or rejected shader/glyph promotions. This tests existing visual continuity; it does not claim a newly approved crossfade or physical frame rate.

## Acceptance

- Same exact build provenance for all reports. Keep original landing page lazy, no editorial pacing/diagnostic requests, Meshopt asset variant, no errors, one opening transfer maximum.
- Candidate layout reads must be fewer than measured frames; compare measured writes. Compare startup medians, long tasks and reuse. No automatic promotion from a single noisy software-runner result.
- Review actual screenshots and physical devices before release. If new entry pilot fails or doesn't improve, retain reference. No changes to Vercel or main.
