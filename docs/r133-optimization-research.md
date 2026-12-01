# R133–R142: literature-backed optimization roadmap

## Evidence and decisions

R120 matched cold entry, software Chromium: local control 4.65 s; constrained control 23.81 s. Asset wait dominates constrained preflight. Current site uses Three.js r180, Meshopt, KTX2, mobile LOD, bounded light slots, adaptive resolution, and gated full-facility readiness. Do not duplicate existing mechanisms.

## Research sources

- Three.js GLTFLoader, KTX2Loader and WebGLRenderer: https://threejs.org/docs/pages/GLTFLoader.html ; https://threejs.org/docs/pages/KTX2Loader.html ; https://threejs.org/docs/pages/WebGLRenderer
- glTF Transform: https://gltf-transform.dev/cli ; https://gltf-transform.dev/modules/extensions/classes/EXTMeshoptCompression
- Meshoptimizer: https://meshoptimizer.org/gltf/
- MDN WebGL best practices: https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices
- Google Web.dev resource priority: https://web.dev/articles/fetch-priority ; https://web.dev/learn/performance/optimize-resource-loading
- Vercel caching: https://vercel.com/docs/caching/cache-control-headers

## Rounds

| Round | Scope | Gate |
| --- | --- | --- |
| R133 | Read-only GLB inventory: embedded texture bytes, meshopt bytes, node names, compression estimates | Inspect actual artifacts; do not infer savings from estimates |
| R134 | Two vs three bounded asset slots; preserve all dependencies and full readiness | Three cold repeats per condition, no errors or incomplete scene; respect data-saving connection |
| R135 | Derived GLB experiments, preserve provenance and named nodes, materials, bounds, animated mechanics | No regression in visual shots and functional scene contracts; pin tool versions |
| R136 | Compare texture sizes and ETC1S/UASTC quality; test color/normal maps separately | Compare artifacts and GPU memory where measurable |
| R137 | Stage-local readiness: origin and dependencies first, then explicit per-stage loading/texture/shader readiness | No unready geometry, no native scroll interception, reverse/fast scroll safe fallback; test cold/warm |
| R138 | Decoder prewarming, measured against no prewarm | No landing-page LCP regression; avoid speculative transfer on data saver |
| R139 | Content-hashed asset URLs, cache policy only on versioned paths | Warm-cache benefit, upgrade correctness, no stale models |
| R140 | Profile draw calls, static batching, frustum culling and shader variants | Preserve articulated parts and transparency order |
| R141 | Dynamic raster and post-processing budgets | Physical mobile frame-time, readable text, no oscillation |
| R142 | Integrated qualification | Desktop/mobile visual comparison, physical device and release gates |

Avoid WebGPU migration until WebGL bottlenecks are measured and addressed. Never assume newer extension support from the current pinned loader. Compression estimates are not CDN transfer measurements. Candidate controls are opt-in; no production promotion.
