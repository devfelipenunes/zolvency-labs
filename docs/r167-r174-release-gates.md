# R167–R174 staged preparation and release gate

## Evidence
- R162: all four jobs passed, 12 cold samples. Three externalized mobile GLBs plus shared textures: 481612 -> 348045 bytes, but cold transfer 2709001 -> 2712650 bytes; local ready 4587.8 -> 5004.8 ms, constrained ready 20785.6 -> 21203.1 ms. Keep shared-textures opt-in; do not integrate into release.
- R143: 16/16 automated jobs passed. Meshopt candidate preferred over WebP (preserves original texture format; 416404 bytes from 947244, 19338 triangles). Mobile R142 control/meshopt screenshots downloaded and compared: 7 pairs at 390x844, Quantum 0.013 average absolute channel difference (0–255), 0.03% pixels with max channel difference >10. Single settled snapshots, not animation equivalence.
- Visual blockers: mobile Blockchain and Quantum text visibly cut off; Cryptography snapshot lacks readable heading. These also occur in the original control. Convergence floor dominates part of frame. Do not treat automated green status as artistic approval.
- R159–R161: 2/2 jobs passed; native Origin movement before complete readiness and fail-closed forward/reverse navigation.
- R151–R158: 5/5 jobs, 30 observations; no consistent native-target scheduling improvement; keep default scheduling.

| Round | Implementation | Gate |
| --- | --- | --- |
| R167 | Narrow disjoint Origin and security range admission | Delayed quantum safety test; ordinary slow-network timing measured separately |
| R168 | Security roots, texture uploads, three shader poses, draw and GPU fence; hide early canvas during preparation | Inspect actual capture; never reveal if not fenced or narrative missing |
| R169 | Skip only previously initialized, unchanged texture objects in the same context | Verify texture version accounting and full warmup retained |
| R170 | Read-only public production CDN probe for identity/gzip/br, raw byte counts and cache headers | No production changes; inspect status, encoding, cache, not merely compression estimate |
| R171 | High-water estimates of attached geometry and texture payloads | Not VRAM; physical mobile and transient decoder allocations still unmeasured |
| R172 | Candidate branch built on R163 lifecycle, reproducible Meshopt build artifacts; no shared-texture default | R163 visual comparison and R167 safety must pass before consolidation |
| R173 | Review actual chapter screenshots; explicit typography blockers | Repair clipping and verify mobile and desktop screenshots, native scroll, text readability |
| R174 | Release checklist | Physical Safari/Android, CDN cache policy and packaging, production approval still required |

The staged candidate is opt-in; full preflight remains authoritative. The 15-second artificial delay is for safety-window coverage, not a performance claim. The content-addressed compressed asset is produced in isolated CI, not deployed to production. No merge or release.
