# Typography polish R01–R08

Candidate: homepage with ?type-polish=candidate. Control: same branch and URL without flag. Global rollback hybrid-perf=control or type-art=control. Based on Sequence release candidate, no production promotion.

- R01: share pinned Space Grotesk variable TTF with existing 400/600 outline atlas; OFL retained. Candidate changes 2D font rather than pretending Arial outlines match.
- R02: bounded raster floor follows governor; no extra pass.
- R03/R04: tone-mapped standard materials, reduced emissive, satin mineral finish.
- R05: thinner extrusion and bevel, retain GPU glyph rig and cache.
- R06: seven small reading-plane offsets, wider fit; no rail change.
- R07: compare candidate/control on same SHA and network, record frame intervals, GPU times, triangles, draw calls, preparation bytes/time, reverse scroll; target no added draw calls, no >10% median regression without review. Raster raises pixel cost; not a guaranteed improvement.
- R08: one candidate policy, tests, retain older branches until evidence reviewed.

Acceptance pending: build with font staging; compare seven reading holds at 320/390/1440, inspect full-size images for edges, contrast, clipping and scene lighting; verify actual font loaded and 3D glyph metadata. Native forward/reverse, reduced-motion and fallback, real iPhone and desktop review. No visual approval or measured performance claim until then.
