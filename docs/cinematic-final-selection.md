# Cinematic roadmap — selection record

Scope frozen at R242. Reference candidate PR #270, commit 95dbcfc371e8e5d2c71aa255217fa9783ad792e2, GitHub Actions 46577564466. Build 296/296 tests; 5/5 bundle budgets; production dependency audit, recovery and reading compatibility passed. At inspection 19 executed jobs succeeded, four visual jobs pending; aggregate has not executed.

## Selection
- Keep compact pacing (R219 fully qualified, run 46575882881) and route-specific runtimePacing dynamic import. R231 cold ready JavaScript 580382 bytes vs R237 500358 (-80024; -13.79%), hero 88011 vs 88039; all matched pilot trials use same built distribution. This is observed browser transfer, not total build size.
- Keep Meshopt as the selected explicit preview route. Source fallback and global rollback retained.
- Do not enable reduced shader holds or glyph-template cache by default. Local median ready (three trials) reference 4573.2 ms, shader 4587.2, glyph 6836.1, combined 6893.9. Limited reference 19794.8, shader 19121.1, glyph 19237.2, combined 20483.0. Mixed results, no consistent overall benefit; retain experimental flags only.
- Shader local compile+pose median 233 -> 164 ms; cache 338 hits / 60 misses but local text prebuild median 360.3 -> 485.7 ms. No claim of GPU time or physical-device speedup.

## Visual evidence
Inspected R219 approved run captures: mobile artifact 15453121127, desktop artifact 15453505950. Arrival screenshots show partially offscreen text in Blockchain and Quantum and no text in Cryptography at sampled transition. This is not proof of clipped reading holds: the three mobile reading-hold measurements (.205026, .624981, .935022) show all six headline/body roles inside the viewport, visibilityEstimate=1. Visual aesthetic and animation continuity still require human review of exact final run. Keep existing art unchanged. Do not activate experimental portrait or finale variants without matched evidence.

## Distribution and release
Final run artifact 15453536707: 50 inventoried dist files, 10999458 bytes; independent SHA-256 verification of all 50 files succeeded. Package is a CI artifact, not hosted deployment.
Selected route: /?hybrid=1&release-preview=candidate
Rollback: /?hybrid=1&release-preview=candidate&hybrid-perf=control
Local preview: unzip distribution and serve dist using python3 -m http.server 4173 --directory dist.
Remaining gates: exact run visual jobs and aggregate pass, inspect matched visual evidence and actual device Safari/Android, consolidate reviewed branches before authorized deployment. No new features or new optimization rounds. No Vercel calls, settings changes, main merges or production deployment. This record is documentation-only and must not be interpreted as approval of pending gates.
