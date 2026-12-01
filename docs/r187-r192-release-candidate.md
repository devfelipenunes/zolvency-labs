# R187–R192 selected release preview

R175: 8/8 jobs passed. R177: 6/6. R186 packaging: 48 files, 11514180 bytes, Meshopt 416404 bytes. R184 limited control/staged/adaptive full readiness 20820/20971/19494 ms; early visible staged/adaptive 17805/13928 ms (3/3 each). Local control/staged/adaptive 4679/6090/6719 ms, no early frame. Adaptive classification selected full in 3/3 local trials but still regressed; no universal activation. All measurements are software-rendered and not physical-device timing.

R187: selected route enables only validated Meshopt. R188: exclude adaptive, shared textures, alternative portrait/finale and hidden motion from selected route; retain isolated experimental code and historical evidence, not a destructive history cleanup. R189: consolidate on existing stacked candidate; no merge to main. R190: reproduce CI asset generation and verification in branch-local Vercel buildCommand. R191: compare source/release/rollback under local/limited conditions (18 planned observations). R192: preview-only decision. 

Routes:
- /?hybrid=1&release-preview=candidate — compressed quantum model, full preflight.
- /?hybrid=1&release-preview=candidate&release-adaptive=candidate — explicit mobile adaptive experiment.
- /?hybrid=1&release-preview=candidate&hybrid-perf=control — global rollback.

No default change for ordinary visitors. Physical Safari/Android, actual deployed asset hashes/cache headers, final visual inspection, CI and explicit production authorization remain gates. Preview may require Vercel authentication; do not disable protection.
