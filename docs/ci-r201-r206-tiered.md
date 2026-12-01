# R201–R206 tiered qualification

R193 finished 11/11 jobs. R194 producer, six startup, Chromium reading, Firefox reading and WebKit reading passed at inspection; three visual jobs and summary were pending. No Vercel calls or config changes. Continue on ci/**.

- R201: reviewed exact lockfile from successful R194 distribution run 46572477768, SHA-256 6e73b5f528550be69756cdc01fc4e8016f62efe1ebec42c749532fc0abe49e1c, 72 dependency entries with npm registry URLs and SHA-512 integrity. One-time read-only artifact recovery on this branch checks hash and root dependencies before npm ci and exports bounded lock metadata for committing exact bytes. It is not yet committed and the temporary recovery must be removed once committed. Artifact retention is 14 days.
- R202: six matched startup jobs accumulated 806.851 logged seconds in R191 and 721.381 seconds in R193 including shared build (10.59% less). This excludes visual/reading jobs, queue time and billing rounding. Source: first/last timestamps from job logs of runs 46570716041 and 46571639407. Not a general CI billing estimate.
- R203/R204: quick tier only for docs/tests changes on non-main PRs; all source, assets, dependencies, workflow/script changes, unknown diffs, manual runs and main targets remain full. Diff uses validated commit SHAs and no rename detection to avoid accidental downgrade. Quick does not qualify a release. Full runs keep all existing hard gates.
- R205: baseline R193 medians from six completed jobs; report historical deltas as advisory. No cross-run latency hard gate.
- R206: one shared workflow now selects qualification tier. Round-specific historical workflows remain unchanged; do not delete until full and quick tier have both passed. Historical preview branches are excluded from ongoing CI-only work; no need for additional Vercel deployments.

Remaining: commit reviewed lockfile, remove temporary artifact recovery, test quick tier with a real docs/test-only PR, validate full dashboard, then audit and retire redundant workflow definitions without erasing history. No merge or production promotion.
