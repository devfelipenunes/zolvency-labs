# R124–R126 evidence and release gates

Base: R119. Integration: R121 camera reversal, R122 local subject light, R123 Quantum portrait frame. R125 extends the hybrid browser matrix to matched 390/1280 art controls and all seven chapter captures. The visual control disables lighting and portrait changes; camera and startup are shared.

## R120 matched entry evidence (run 46557300955)

| Network | Control ready | Intent prefetch ready | Control / candidate long tasks |
|---|---:|---:|---:|
| Local software Chromium | 4649.3 ms | 5164.7 ms | 5 / 3 |
| Limited (180 ms latency, 200000 B/s download) | 23807.3 ms | 23754.9 ms | 3 / 3 |

All four jobs completed; one opening model request in each, candidate reused the prefetched buffer, no page errors. One observation per condition, no reliable speedup; no physical GPU or real network claim. Preserve existing idle prefetch and make the additional intentional-entry transfer opt-in (`hybrid-intent-prefetch=candidate`). Do not advance it by default.

## Next performance gate

Collect matched repeated readiness and critical-path measurements (network, asset wait, texture submission, shader compilation, fence, presentation), separate cold/warm cache and record actual device. Optimize only the observed dominant phase; never weaken readiness, late-entry safety, reduced motion, or resource integrity to make numbers smaller.

## Release decision

- R121–R123 unit tests, build and reading checks passed independently; live browser qualification was still running when integration was assembled.
- Require all five integrated jobs, actual screenshot review, native forward/reverse traces, and physical iOS/Android checks. No claim of visual acceptance from CI alone.
- No asset changes, new scenes or production merge. Keep independent lighting and portrait rollback flags. No new product claims.
