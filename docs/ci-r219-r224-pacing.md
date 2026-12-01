# R219–R224: compact pacing and runtime dependency isolation

R219: source 432976 characters, encoded 91815 characters. All 22400 curve intervals retained. Maximum absolute sample quantization error measured 4.999866076715875e-10. Source JSON stays canonical; deterministic delta-varint encoding and strict decoder. No trajectory edit or sample reduction. CI must verify equivalence of interpolation and all existing tests.

R220/R221: move runtime interpolation into a module with no pose generation imports; keep authoring API compatible. Runtime import no longer includes camera review, Three.js or cinematic-cut generation through the old authoring module. Require exactly one runtimePacing chunk <=150 KB and no cameraPacing authoring chunk. Vite output still needs validation. This optimizes the editorial pacing path; the hybrid route uses native localRange mapping and does not load this module, so do not attribute improvement to hybrid startup without evidence.

R222/R223: shader/preflight work deferred pending successful failure-recovery qualification and runtime build measurements. Do not remove warmup/fences or change art in this candidate.

R224: full GitHub-only qualification, including bundle budget, startup, visual and recovery checks. R213 prior build 289/289 tests, all five bundle budgets passed, npm production audit zero reported advisories. R201 full CI passed; other full qualifications still pending when inspected. No Vercel calls, deployment, main merge, or production changes.
