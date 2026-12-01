# R181–R186 release audit
Evidence at branch creation: R177 coalesced 2577148 transfer bytes vs 2709001 control (-131853); local 4600.8 vs 4450.5 ms; limited 20172.9 vs 20695.5 ms; last shared-only limited job pending. Keep shared-texture pilot independent until full visual/transport qualification. R179 local staged 5773.7 vs control 5542.9 ms, no early-visible frames in either. Limited and portrait jobs still pending.
- R181: Meshopt is the preferred compressed asset; no unproven experiment enabled by default.
- R182: isolated opt-in brighter text materials, unchanged global exposure.
- R183: final shot optical target/lens adjustment only, unchanged physical camera positions.
- R184: adaptive policy skips early preflight if all assets already arrived or the opportunity threshold is not met; save-data is excluded. No bandwidth guarantee.
- R185: explicit release-preview=candidate route selects verified Meshopt and mobile adaptive staging, retaining explicit parameter overrides and hybrid-perf=control rollback. Portrait, final contrast, hidden motion, shared textures are not bundled as default winners.
- R186: CI build package includes actual derived GLBs and source fallback; validate dist hashes and inventory and upload artifact. This is not a deployed Vercel preview. Eleven planned jobs (six timing, four visual, one package); physical mobile, deployed cache validation and release approval remain gates.
