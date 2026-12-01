# R213–R218 qualification gates and return to graphics

R212 documentation-only quick control completed 3/3 jobs; full R207 producer passed 289/289 tests, 6/6 startup jobs, Chromium/Firefox/WebKit reading. Three visual jobs and final aggregation pending at inspection. npm and derived cache misses were reported. Do not retire older workflows or merge to main until full qualification. All ongoing work remains on ci/**; no Vercel calls or config changes.

R215: read-only npm audit --omit=dev, JSON artifact, high/critical production advisories or unavailable audit block full qualification. Moderate/low are reported; development dependencies not covered. No automatic npm audit fix.

R216: measured R207 artifact (run 46573938370, artifact 15452320969): HTML-linked JS 280467 raw bytes, 87374 gzip bytes (Python gzip); CSS 69538 bytes; all JS 2283925 bytes, 832641 gzip. Proposed hard ceilings are 310000 / 100000 / 80000 / 2500000 / 900000 respectively; gzip implementation in CI uses Node zlib level 9. These are build budgets, not observed browser transfer. Largest lazy chunks: cameraPacing 922890 bytes and threeScene 969998 bytes. Keep dynamic loading; optimize those separately without sacrificing scene quality.

R217: recovery probe injects hangar download failure and actual WEBGL_lose_context after live readiness in Chromium SwiftShader. Require readable fallback, no live canvas, explicit reading-mode toggle/reentry, and successful live 3D again without JavaScript page errors. Four screenshots and same-build provenance. Does not assert physical Safari/Android or automatic context restoration.

R213/R214: latest CI branch contains the prior stacked implementation. No destructive cleanup yet; full gate pending, quick confirmed. R218: resume graphics optimization after the above checks pass. No deployment, main merge, or release.
