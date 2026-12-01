# R135–R142 qualification and promotion gates

R133/R134 CI 46558725164: 12 cold measurements, two slots versus three. Local median 4696.3 / 5641.2 ms; limited median 24466.6 / 24611.6 ms. Keep two slots as default. R133 audit: original quantum 947244 bytes, 153593 bytes embedded images, no Meshopt/KTX2. Existing assets mostly already have both extensions.

| Round | Implementation | Remaining gate |
| --- | --- | --- |
| R135 | Pinned glTF Transform 4.5.1 CI pipeline, Meshopt without mesh simplification, source hash and node/triangle checks; isolated derived GLB loader with original fallback | CI output, bounds and suspension/visual equivalence |
| R136 | Base-color WebP variant layered on Meshopt; original other texture slots retained | Compare quality and bytes; KTX2 variant still requires a vetted KTX encoder and separate normal-map assessment |
| R137 | Observe origin/security/quantum/finale asset milestones using actual visible-set dependencies; fail-closed pure stage admission contract | Actual staged texture/shader/fence lifecycle and early reveal not implemented. Keep complete startup. Fast/reverse scroll and fallback gate |
| R138 | Existing KTX2 decoder prewarm versus explicit control; record init timing | Repeated results; landing-page/LCP check |
| R139 | Content-hashed derived file names and manifest revalidation, Vercel headers only for derived assets | Verify headers on preview with generated assets and cold/warm cache; do not publish unversioned assets as immutable |
| R140 | Existing restricted static rack batching exposed as independent opt-in; per-root material/geometry/draw inventory | Check whether eligible groups actually exist and compare visuals |
| R141 | Existing adaptive GPU/raster policy compared with disabled control in full chapter captures | Physical mobile performance and quality gate |
| R142 | 8 cold benchmark jobs, 3 samples each; 8 full visual qualification jobs (including reading-only) | All CI jobs, artifact review, physical device checks, final integrated winner and explicit production approval |

Derived files are generated only in isolated CI, not in normal Vercel builds. Original source assets and their locks stay unchanged. No candidate is enabled by default; no performance claims from a queued run. R137 asset milestones are not GPU or presentation readiness. Source references: https://gltf-transform.dev/cli ; https://gltf-transform.dev/modules/functions/functions/meshopt ; https://threejs.org/docs/pages/KTX2Loader.html ; https://vercel.com/docs/caching/cache-control-headers .
