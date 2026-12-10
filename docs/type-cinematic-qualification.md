# R13–R20 cinematic typography audition

Opt-in on the hybrid experience: `?type-polish=candidate&type-natural=candidate&type-cinematic=candidate`. Removing the last flag restores R09–R12, and type-art=control or hybrid-perf=control disable the entire stack.

| Round | Implementation | Limit |
| --- | --- | --- |
| R13 | Seven environment-responsive material profiles, restrained emissive, existing physical scene lights and environment response | No extra light sources; env-map response depends on active renderer/environment |
| R14 | Project the authored hold's world target, bounded parallax during transition, existing ray clearance and neutral reading pose | Not fixed mesh mounting or certified continuous collision avoidance |
| R15 | Existing governor-controlled raster, higher reading cap, low-DPR native AA audition, two-segment bevel | Real GPU cost and antialias support require device test |
| R16 | Bevel geometry and face/side/back shading through vertex colors, existing depth test | Approximate self-shading, not new cast shadows or physical contact AO; existing emergency fallback preserved |
| R17 | Reduce existing bloom pass strength at holds; recover baseline at optical endpoints; lower emissive | Only when bloom already enabled, affects whole scene, not selective postprocessing |
| R18 | Bounded depth arc and reversible yaw, exact endpoints, no time-dependent inertia | Programmatic scroll checks, not full native touch on every chapter |
| R19 | Seven individually framed scenes; Quantum lower on portrait and left on desktop with larger reading allocation than R09 | Equipment overlap must be inspected |
| R20 | Unit tests, 12 matched CI jobs (3 widths x 4 variants), seven holds each, matched forward/reverse screenshots and performance report | No approval until actual captures and device tests |

The stacked PR preserves #295 and its in-flight CI; no deployment, merge, or new production default. Review the 7 holds and six transition positions in both directions; inspect visual legibility, foreground/background separation, depth test emergency cases and physical mobile performance. Keep the older candidate if any regression is unacceptable.