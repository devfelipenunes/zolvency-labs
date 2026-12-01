# R207–R212 CI hardening

R207: exact npm lock recovered from R201 build job 142389984036 (run 46573423384), originally R194 distribution. Git blob f74526e40b2a7b3311ce6d030b74987e2973cb18 matches independently extracted artifact. SHA-256 6e73b5f528550be69756cdc01fc4e8016f62efe1ebec42c749532fc0abe49e1c; 72 dependency entries. Both producer tiers now require npm ci; temporary cross-run recovery and actions:read permission removed. No external deployment.

R208: R201 producer passed with cache misses for npm and derived models, not evidence of cross-run hits. PR caches may be scoped to merge refs; retain verified regeneration. New lock changes producer cache key. Measure actual cache hits on subsequent comparable runs before claiming benefit.

R209: remove temporary lock review script; keep historical round-specific workflows until new full and quick qualification pass. No destructive historical cleanup.

R210: eleven package-verifier unit cases (one valid and ten failure scenarios) exercise commit/run mismatch, corrupt lock/inventory/file, missing/extra file, duplicate/traversal path and symlink. Every successful consumer copies producer provenance into its report. Aggregate checks commit/run/inventory before accepting reports, preventing stale results from different distributions on retries.

R211: artifacts use compression-level 1 and overwrite for same-name retries, retain 14 days. No measured archive-size/time improvement yet; overwriting same-run artifacts replaces previous attempt evidence. Failed jobs may rerun against same build; if a rebuilt distribution differs, all consumers must qualify that exact distribution.

R212: full qualification and independent docs-only quick probe must pass; no release or merge to main. Cache hits, full aggregate visual report and workflow retirement are remaining gates. No Vercel API calls or configuration changes.
