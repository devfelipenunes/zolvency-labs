# V1 closeout R1 — evidence and next integration

## Verified
#281 and #282: runs 46631090049 and 46632926685 completed 25/25 executed jobs, no failures. Full entry, native HTTP cache, readiness, keyboard fallback, real timeout and retry, partial model inventory stable. #283 run 46634723906: build 306/306, five budgets (287796 entry JS, 89909 entry gzip, 72065 CSS, 1776968 total JS, 619384 total gzip), production npm audit zero reported vulnerabilities, both overlap jobs and editorial gate successful. Final visuals still pending at observation. Live seam: 198 samples, 9 live, 6 intermediate. Existing four-width editorial checks and same-build package hash verification passed in preceding runs. Bundled asset acquisition record identifies CC0-1.0 and original source locks; this is repository provenance, not independent verification of every upstream license. No assertion of WCAG certification or full security audit.

32 balanced cold trials on software Chromium, #283:
| Pilot | Local median ms | Limited median ms | Local paired median delta ms | Limited paired median delta ms | Faster local/limited |
| --- | ---: | ---: | ---: | ---: | --- |
| Reference | 4114 | 19960 | 0 | 0 | — |
| Prefetch | 4055 | 19934.5 | -80 | -10.5 | 3/4, 3/4 |
| Concurrency | 4088 | 19723.5 | -95.5 | -239.5 | 3/4, 4/4 |
| Typography | 4189.5 | 19605.5 | -97.5 | -364 | 3/4, 4/4 |

All 2624197 B, one hangar request, all 16 compiles, 2 draws and fence, seven entries. Typography overlap actually executed in 8/8 cases (at 1/10 roots). Prefetch gain marginal, not selected for combination. Concurrency/typography effects modest and not additive. Compare reference, concurrency, typography, combined on same build in balanced 32 new trials; none promoted. No claims of physical device or production speed. Full integral remains explicit.

## Implemented candidate / qualification required
- C04.3: Stage-owned AbortController passed into asynchronous scene construction; abort on timeout, restore or unmount. Register acquisition abort before first model resolves; guard touch listeners during early disposal, no post-cancellation acquisition. Full-entry first GLB and its low-detail fallback use abortable fetch and existing parse path when not satisfied by opening prefetch. Release dedicated full-entry context explicitly at exit, and unfinished contexts on cancellation. Subsequent GLTF parsing and decoder tasks may still settle asynchronously; retain late resource draining. Do not claim all network transfers are abortable or complete absence of memory leaks.
- C04.2/C05.4: stall a model beyond the actual timeout, require lost WebGL context before releasing held request; five consecutive entry/exit cycles in same page, stable model inventory and exactly one live context, released at research. Test reentry from scroll top; normal route still not promoted.
- C01/C02/C14: combined same-runner experiment, four repetitions each condition, current readiness gates retained.
- C09/C10: fragment targets and 640 CSS-pixel reflow proxy for desktop zoom in existing editorial audit. Not a screen-reader or real zoom test.
- C03/C11/C12/C15: existing artifact SHA256/lock verification, audit gate and noindex preserved; documentation and final release checklist remain. Production cache headers and deployment unchanged.

## Physical device protocol (C08/C09/C14)
Use authorized local or hosted candidate, actual iOS Safari and Android Chrome (mid-tier and a recent device if available), desktop browser with GPU. Record model/OS/browser, battery mode, viewport, network profile, selected commit. First and repeat visits, 3 each; time navigation to unlock and portal resume; record 7 chapters forward/reverse, at least 2 rapid scroll reversals, rotate during loading/hero/3D, background/foreground, reduced-motion, reading fallback, 5 reentries. Use existing device-study=1 capture for active frame p50/p95 and gaps, note missing GPU timing when unsupported; record measured frame intervals and visible dropped frames, not inferred FPS from software renderer. Use OS tools for temperature and memory if available, record unavailable explicitly. Validate focus and VoiceOver/TalkBack, real browser zoom and text scaling. Compare reference and candidate on same device; stop on excessive heat or crashes. This is a protocol, not completed physical evidence. No remote access to physical devices in this turn.

## Closeout blockers
First cold limited median ~19.6–20s, target <=10s not reached. Desktop/mobile human art approval, full 3D Firefox/WebKit compatibility, physical devices, institutional contact and hosted preview/authorization remain open. No main/Vercel changes. Do not launch production. Scope frozen; at most two corrections after a failed hypothesis, retain known good reference.
