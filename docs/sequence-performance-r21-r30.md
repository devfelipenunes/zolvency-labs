# R21–R30 — performance qualification (2026-12-10)

Baseline integrated release 308bf35c26a6e992ec6224b4d1bb7ef7f7847352. Preview is READY but exact release CI still has failed historical and current checks. Do not promote. Source evidence: shared run 48597458426, startup artifact 16431752712, complete-entry artifact 16431553305. One local startup sample reached live in 7.637 s, with 0.942 s environment/type (0.941 s prebuild), 3.304 s warm submission and 1.487 s fence. Full-entry test recorded 4.932 s local and 20.111 s limited; not equivalent to canonical adaptive route or real-device latency. Existing benchmark uses SwiftShader.

Candidate flags: on actual hybrid sequence, add smooth-perf=candidate; remove or set control to revert. Existing global rollback wins. No production change.

| Round | Status |
| --- | --- |
| R21 | Implemented opt-in overlap of opening and font requests after mobile stage eligibility; exact glyph template reuse |
| R22 | Implemented removal of artificial compile-only sleeps; retain all authored compile calls, draws, fences |
| R23 | Paired sequence entry benchmark, no unsafe reveal or gate removal |
| R24 | Settled reading raster recovery, retains governor and moving base quality |
| R25 | Prebuild cache and visible subtree raycast candidate; preserve clearance/occlusion filtering |
| R26 | Existing adaptive AO preserved; no extra effects changes before measured evidence |
| R27 | Camera path and motion unchanged pending measured latency; do not optimize by changing direction |
| R28 | Paired per-phase, frame, geometry, context and forward/reverse samples |
| R29 | Historical complete startup test expects legacy .experience-loader on modern homepage; current v1_editorial also timed out at ci-entry-seam-live.mjs:46. Investigate separately; no timeout extensions or silent waivers |
| R30 | Dedicated one-build four-cell matrix: 390/1280 x local/limited, reference and candidate with identical art/sequence flags, screenshots, error/context assertions |

Acceptance requires successful exact-head CI, paired real-route evidence and visual quality parity. No FPS claim from CPU submit timing. Repeated runs/device validation needed before promotion; do not equate GPU software timing with physical iPhone.