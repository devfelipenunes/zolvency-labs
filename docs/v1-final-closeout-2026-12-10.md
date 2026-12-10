# V1 release closeout — 2026-12-10

Release PR #293; source baseline f4e6a94c118dc39fcf6dd4cc5bf4b7d1fe68dbe0. No production publish until founder acceptance and exact-head checks. User reported blur, artificial text, incorrect illumination and inconsistent fonts.

| Round | Work | Gate |
|---|---|---|
| F01 | Shared Space Grotesk 400/600 generated from same pinned OFL file as 3D; CSS candidate with rollback | real web font loaded; typography owner approval (2D changes from Arial) |
| F02 | Shallower glyphs, finer curves, governor-aware raster floor | seven-scene screenshots; triangle count and frame-time comparison |
| F03 | Matte finish, reduced emission, tone mapping | visually review real lighting and contrast, no scene changes |
| F04 | matched 390/1280 CSS pixel seven-act captures, reverse path | inspect actual captures; physical 390/430 Safari pending |
| F05 | existing closeout loading/return/GPU matrix and isolated typography A/B | exact-head CI and device evidence |
| F06 | inventory of open PRs; preserve heads and compare unique changes before closing | only close verified superseded work; keep branch/links, no bulk merge |
| F07 | investigate failed legacy checks; require actual selected release checks | no silent waiver or disabling tests |
| F08 | approval, merge and production verify | contact/domain/hosting/founder approval issue #15 |

Candidate: ordinary homepage; control: `?type-polish=control`. Explicit hybrid comparisons use `&type-polish=candidate` or control. The previous desktop .75 raster experiment is not selected. No claim of visual or device approval. The browser A/B compares the same release options without the desktop raster pilot.

## F06 inventory — 101 open PRs at snapshot

Groups are provisional triage, not proof of equivalence. Historical stack branches remain untouched; compare ancestry, patch and evidence before closing each. PR #293 is the only planned release integration.

| PR | Base | Head | Group | Title |
|---|---|---|---|---|
| [#293](https://github.com/devfelipenunes/zolvency-labs/pull/293) | main | ci/sequence-r6-integration | release | Release — Sequence: adaptive loading, reverse scroll and WebGL stability |
| [#284](https://github.com/devfelipenunes/zolvency-labs/pull/284) | ci/v1-full-entry-overlap | ci/v1-closeout-lifecycle | V1 qualification | V1 closeout R1/R2 — Cancel-safe GPU ownership, repeat cycles and combined benchmark |
| [#283](https://github.com/devfelipenunes/zolvency-labs/pull/283) | ci/v1-full-entry-recovery | ci/v1-full-entry-overlap | V1 qualification | V1 — Complete closeout roadmap and parallel full-entry overlap qualification |
| [#282](https://github.com/devfelipenunes/zolvency-labs/pull/282) | ci/v1-full-entry-repeat | ci/v1-full-entry-recovery | V1 qualification | V1 — Complete entry recovery and resident memory evidence |
| [#281](https://github.com/devfelipenunes/zolvency-labs/pull/281) | ci/v1-full-entry-residency | ci/v1-full-entry-repeat | V1 qualification | V1 — Immediate loading wordmark and repeat-entry cache evidence |
| [#280](https://github.com/devfelipenunes/zolvency-labs/pull/280) | ci/v1-full-entry | ci/v1-full-entry-residency | V1 qualification | V1 — Full-entry resident GPU pause and keyboard bypass correction |
| [#279](https://github.com/devfelipenunes/zolvency-labs/pull/279) | ci/v1-entry-final-selection | ci/v1-full-entry | V1 qualification | V1 — Optional complete preloading before site access |
| [#278](https://github.com/devfelipenunes/zolvency-labs/pull/278) | ci/v1-paired-entry | ci/v1-entry-final-selection | V1 qualification | V1 — Final measured entry selection and visual requalification |
| [#277](https://github.com/devfelipenunes/zolvency-labs/pull/277) | ci/v1-resource-path | ci/v1-paired-entry | V1 qualification | V1 — Paired startup qualification and safe warm-yield comparison |
| [#276](https://github.com/devfelipenunes/zolvency-labs/pull/276) | ci/v1-entry-seam | ci/v1-resource-path | V1 qualification | V1 — Reuse self-contained corridor downloads without sharing mutable geometry |
| [#275](https://github.com/devfelipenunes/zolvency-labs/pull/275) | ci/v1-entry-flow | ci/v1-entry-seam | V1 qualification | V1 — Select measured entry flow and synchronize live 2D/3D seam |
| [#274](https://github.com/devfelipenunes/zolvency-labs/pull/274) | ci/v1-integrated-closeout | ci/v1-entry-flow | V1 qualification | V1 — Entry performance and reversible 2D/3D handoff |
| [#273](https://github.com/devfelipenunes/zolvency-labs/pull/273) | ci/v1-final-roadmap | ci/v1-integrated-closeout | V1 qualification | V1.0 — Integrated final qualification (F01–F08) |
| [#272](https://github.com/devfelipenunes/zolvency-labs/pull/272) | ci/cinematic-selected-candidate | ci/v1-final-roadmap | V1 qualification | V1.0 — Roadmap definitivo de fechamento (F01–F08) |
| [#271](https://github.com/devfelipenunes/zolvency-labs/pull/271) | ci/r237-r242-cinematic-qualification | ci/final-cinematic-selection | performance/CI | Final cinematic selection — freeze roadmap and record measured evidence |
| [#270](https://github.com/devfelipenunes/zolvency-labs/pull/270) | ci/r231-r236-render-evidence | ci/r237-r242-cinematic-qualification | performance/CI | R237–R242: cinematic roadmap closeout and independent optimization pilots |
| [#269](https://github.com/devfelipenunes/zolvency-labs/pull/269) | ci/r219-r224-pacing-compact | ci/r231-r236-render-evidence | performance/CI | R231–R236: measure real browser transfer and shader/text preparation |
| [#268](https://github.com/devfelipenunes/zolvency-labs/pull/268) | ci/r213-r218-quality-budgets | ci/r219-r224-pacing-compact | performance/CI | R219–R224: compact camera pacing and isolate authoring code |
| [#267](https://github.com/devfelipenunes/zolvency-labs/pull/267) | ci/r207-r212-pipeline-hardening | ci/r213-r218-quality-budgets | performance/CI | R213–R218: production audit, bundle budgets and WebGL recovery |
| [#266](https://github.com/devfelipenunes/zolvency-labs/pull/266) | ci/r207-r212-pipeline-hardening | ci/r212-quick-tier-check | performance/CI | R212: verify docs-only quick qualification |
| [#265](https://github.com/devfelipenunes/zolvency-labs/pull/265) | ci/r201-r206-tiered-qualification | ci/r207-r212-pipeline-hardening | performance/CI | R207–R212: locked dependencies and retry-safe CI qualification |
| [#264](https://github.com/devfelipenunes/zolvency-labs/pull/264) | ci/r194-r200-quality | ci/r201-r206-tiered-qualification | performance/CI | R201–R206: tiered GitHub qualification and reviewed dependency recovery |
| [#263](https://github.com/devfelipenunes/zolvency-labs/pull/263) | ci/r193-shared-qualification | ci/r194-r200-quality | performance/CI | R194–R200: GitHub-only cache, regression reports and browser compatibility |
| [#262](https://github.com/devfelipenunes/zolvency-labs/pull/262) | preview/r187-r192-release-candidate | ci/r193-shared-qualification | performance/CI | R193: GitHub-only shared build and qualification pipeline |
| [#261](https://github.com/devfelipenunes/zolvency-labs/pull/261) | preview/r181-r186-release-audit | preview/r187-r192-release-candidate | performance/CI | R187–R192: narrow selected release and reproduce preview build |
| [#260](https://github.com/devfelipenunes/zolvency-labs/pull/260) | preview/r175-r180-portrait-staged | preview/r181-r186-release-audit | performance/CI | R181–R186: adaptive staging and verifiable preview package |
| [#259](https://github.com/devfelipenunes/zolvency-labs/pull/259) | preview/r167-r174-staged-preflight | preview/r175-r180-portrait-staged | performance/CI | R175–R180: portrait typography and measured staged readiness |
| [#258](https://github.com/devfelipenunes/zolvency-labs/pull/258) | preview/r162-shared-texture-assets | preview/r177-shared-texture-coalescing | performance/CI | R177: coalesce audited KTX2 transfers per graphics session |
| [#257](https://github.com/devfelipenunes/zolvency-labs/pull/257) | preview/r163-r166-render-lifecycle | preview/r167-r174-staged-preflight | performance/CI | R167–R174: disjoint staged camera, shader readiness and CDN audit |
| [#256](https://github.com/devfelipenunes/zolvency-labs/pull/256) | preview/r159-r166-progressive-origin | preview/r163-r166-render-lifecycle | performance/CI | R163–R166: hidden motion and graphics resource lifecycle |
| [#255](https://github.com/devfelipenunes/zolvency-labs/pull/255) | preview/r151-r158-resource-efficiency | preview/r162-shared-texture-assets | performance/CI | R162: lossless shared KTX2 texture assets |
| [#254](https://github.com/devfelipenunes/zolvency-labs/pull/254) | preview/r151-r158-resource-efficiency | preview/r159-r166-progressive-origin | performance/CI | R159–R161: bounded interactive Origin before full facility readiness |
| [#253](https://github.com/devfelipenunes/zolvency-labs/pull/253) | preview/r146-r150-progressive-preview | preview/r151-r158-resource-efficiency | performance/CI | R151–R158: resource inventory, scheduling and cache efficiency |
| [#252](https://github.com/devfelipenunes/zolvency-labs/pull/252) | preview/r144-origin-preflight | preview/r146-r150-progressive-preview | performance/CI | R146–R150: safe progressive Origin poster and verified compressed asset |
| [#251](https://github.com/devfelipenunes/zolvency-labs/pull/251) | preview/r135-r142-qualification | preview/r144-origin-preflight | performance/CI | R144: measure origin GPU preflight while later rooms load |
| [#250](https://github.com/devfelipenunes/zolvency-labs/pull/250) | preview/r133-asset-research | preview/r135-r142-qualification | performance/CI | R135–R142: quantum compression, staged readiness and rendering qualification |
| [#249](https://github.com/devfelipenunes/zolvency-labs/pull/249) | preview/r127-r130-critical-path | preview/r133-asset-research | performance/CI | R133–R134: evidence-led asset inventory and bounded concurrency |
| [#248](https://github.com/devfelipenunes/zolvency-labs/pull/248) | preview/r124-integrated-cinematic | preview/r127-r130-critical-path | performance/CI | R127–R130: isolate asset transfer reuse and compile-only scheduling |
| [#247](https://github.com/devfelipenunes/zolvency-labs/pull/247) | preview/r119-intent-prefetch | preview/r124-integrated-cinematic | performance/CI | R124/R125: integrate cinematic candidates and matched seven-chapter review |
| [#246](https://github.com/devfelipenunes/zolvency-labs/pull/246) | preview/r119-intent-prefetch | preview/r120-matched-entry | performance/CI | R120: compare cold entry at identical scroll coordinates |
| [#245](https://github.com/devfelipenunes/zolvency-labs/pull/245) | preview/r119-intent-prefetch | preview/r123-portrait-type | performance/CI | R123: isolate Quantum portrait reading frame |
| [#244](https://github.com/devfelipenunes/zolvency-labs/pull/244) | preview/r119-intent-prefetch | preview/r122-light-separation | performance/CI | R122: hybrid local subject-lighting candidate |
| [#243](https://github.com/devfelipenunes/zolvency-labs/pull/243) | preview/r119-intent-prefetch | preview/r121-camera-reversal | performance/CI | R121: restart guided acceleration on scroll reversal |
| [#242](https://github.com/devfelipenunes/zolvency-labs/pull/242) | preview/r118-quick-scroll-probe | preview/r119-intent-prefetch | performance/CI | R119: overlap intentional mobile entry transfer and cold-scroll A/B |
| [#241](https://github.com/devfelipenunes/zolvency-labs/pull/241) | preview/r117-cinematic-entry | preview/r118-quick-scroll-probe | performance/CI | R118 diagnostic: fast cold scrolling, no settle-before-measure |
| [#240](https://github.com/devfelipenunes/zolvency-labs/pull/240) | preview/r95-r101-hybrid-foundation | preview/r117-cinematic-entry | performance/CI | R117: direct cinematic entrance, rendered hangar preview and earlier live handoff |
| [#225](https://github.com/devfelipenunes/zolvency-labs/pull/225) | preview/r94-immersive-roadmap | preview/r95-r101-hybrid-foundation | hybrid foundation | R95–R106: hybrid editorial gateway with existing A facility |
| [#224](https://github.com/devfelipenunes/zolvency-labs/pull/224) | preview/r88-integrated-candidate | preview/r94-immersive-roadmap | cinematic selection | R94: Immersive Experience 2.0 roadmap and research |
| [#222](https://github.com/devfelipenunes/zolvency-labs/pull/222) | preview/r90-version-a-pacing | preview/r92-a-transition-polish | cinematic selection | R92: cohesive typography docking on approved A |
| [#221](https://github.com/devfelipenunes/zolvency-labs/pull/221) | preview/r90-version-a-pacing | preview/r91-a-glyph-delta | cinematic selection | R91: exact glyph delta updates on version A |
| [#220](https://github.com/devfelipenunes/zolvency-labs/pull/220) | preview/r88-integrated-candidate | preview/r90-version-a-pacing | cinematic selection | R90: cinematic pacing on approved version A |
| [#219](https://github.com/devfelipenunes/zolvency-labs/pull/219) | preview/r88-integrated-candidate | preview/r89-art-direction | cinematic selection | R89: portrait art direction and body contrast pilot |
| [#218](https://github.com/devfelipenunes/zolvency-labs/pull/218) | preview/r83-organic-motion | preview/r88-integrated-candidate | cinematic selection | R88: integrated motion, spatial pilot and diagnostic startup contract |
| [#217](https://github.com/devfelipenunes/zolvency-labs/pull/217) | preview/r83-organic-motion | preview/r87-comparison | cinematic selection | R87: matched revision evidence and performance comparison |
| [#216](https://github.com/devfelipenunes/zolvency-labs/pull/216) | preview/r83-organic-motion | preview/r86-glyph-bounds | cinematic selection | R86: cache glyph bounds and rank computation |
| [#215](https://github.com/devfelipenunes/zolvency-labs/pull/215) | preview/r83-organic-motion | preview/r85-camera-audit | cinematic selection | R85: camera trajectory hotspot audit |
| [#214](https://github.com/devfelipenunes/zolvency-labs/pull/214) | preview/r83-organic-motion | preview/r84-spatial-parallax | cinematic selection | R84: bounded world-reference parallax pilot |
| [#213](https://github.com/devfelipenunes/zolvency-labs/pull/213) | preview/r81-scene-presence | preview/r83-organic-motion | typography research | R83: organic scroll-driven glyph motion |
| [#212](https://github.com/devfelipenunes/zolvency-labs/pull/212) | preview/r80-stage-handoff | preview/r81-scene-presence | typography research | R81: scene-specific 3D choreography and typographic presence |
| [#211](https://github.com/devfelipenunes/zolvency-labs/pull/211) | preview/r79-cinematic-type | preview/r80-stage-handoff | typography research | R80 stage flow: exit, then entrance, with ordered per-letter movement |
| [#210](https://github.com/devfelipenunes/zolvency-labs/pull/210) | preview/r78-sculpted-flow | preview/r79-cinematic-type | typography research | R79 cinematic flow: readable moving glyphs with projected frame fit |
| [#209](https://github.com/devfelipenunes/zolvency-labs/pull/209) | preview/r77-visible-reading | preview/r78-sculpted-flow | typography research | R78 sculpted flow: expressive spatial motion and actual cut visibility |
| [#208](https://github.com/devfelipenunes/zolvency-labs/pull/208) | preview/r76-camera-synced-ribbon | preview/r77-visible-reading | typography research | R77: keep 3D letters readable at every camera stop |
| [#207](https://github.com/devfelipenunes/zolvency-labs/pull/207) | preview/r75-ordered-ribbon | preview/r76-camera-synced-ribbon | typography research | R76: camera-synchronized typography, freeze on every camera stop |
| [#206](https://github.com/devfelipenunes/zolvency-labs/pull/206) | preview/r74-alive-hierarchy | preview/r75-ordered-ribbon | typography research | R75: ordered kinetic ribbon, no mixed titles, visibly continuous motion |
| [#205](https://github.com/devfelipenunes/zolvency-labs/pull/205) | preview/r74-architectural-pressure | research/r74-surface-contact | typography research | R74 C: real glyph triangle contact diagnostics |
| [#204](https://github.com/devfelipenunes/zolvency-labs/pull/204) | design/r74-continuous-architecture | preview/r74-architectural-pressure | typography research | R74 B/C: surveyed architectural depth and proximity-driven pressure |
| [#203](https://github.com/devfelipenunes/zolvency-labs/pull/203) | design/r74-continuous-architecture | preview/r74-alive-hierarchy | typography research | R74 A/E: living glyph motion and integrated reading hierarchy |
| [#202](https://github.com/devfelipenunes/zolvency-labs/pull/202) | preview/r73-guided-wave | design/r74-continuous-architecture | typography research | R74 execution: continuous architectural typography |
| [#201](https://github.com/devfelipenunes/zolvency-labs/pull/201) | design/r73-guided-typographic-wave | research/r73-structural-guides | typography research | R73: measure real facility guide corridors for architecture-led type |
| [#200](https://github.com/devfelipenunes/zolvency-labs/pull/200) | design/r73-guided-typographic-wave | preview/r73-directed-layout | typography research | R73: scene-directed text placement and separated reading rhythm |
| [#199](https://github.com/devfelipenunes/zolvency-labs/pull/199) | design/r73-guided-typographic-wave | preview/r73-guided-wave | typography research | R73: six ordered cinematic glyph trains |
| [#198](https://github.com/devfelipenunes/zolvency-labs/pull/198) | preview/r72-cinematic-corridors | design/r73-guided-typographic-wave | typography research | R73 art direction: Guided Typographic Wave |
| [#197](https://github.com/devfelipenunes/zolvency-labs/pull/197) | preview/r71-glyph-clearance | preview/r72-cinematic-corridors | typography research | R72: distinct cinematic formations and quantum obstruction repair |
| [#196](https://github.com/devfelipenunes/zolvency-labs/pull/196) | preview/r70-visible-corridors | preview/r71-glyph-clearance | typography research | R71: measured glyph clearance, surface visibility and GPU transition bridge |
| [#195](https://github.com/devfelipenunes/zolvency-labs/pull/195) | preview/r69-all-transitions | preview/r70-visible-corridors | typography research | R70: visible world-space transit corridors and occlusion acceptance gates |
| [#194](https://github.com/devfelipenunes/zolvency-labs/pull/194) | preview/r68-integrated-kinetic | preview/r69-all-transitions | typography research | R69 F05: all six continuous world-space title transitions |
| [#193](https://github.com/devfelipenunes/zolvency-labs/pull/193) | preview/r68-font-gpu | preview/r68-integrated-kinetic | typography research | R68 integrated: kinetic typography candidate across the eight fronts |
| [#192](https://github.com/devfelipenunes/zolvency-labs/pull/192) | preview/r67-curved-motion | preview/r68-continuous-transition | typography research | R68 F05: persistent world-space title bridge between two real scenes |
| [#191](https://github.com/devfelipenunes/zolvency-labs/pull/191) | preview/r67-curved-motion | preview/r68-contact-spatial | typography research | R68 F04/F06: measured glyph contact bake and seven-act world anchor audition |
| [#190](https://github.com/devfelipenunes/zolvency-labs/pull/190) | preview/r67-curved-motion | preview/r68-font-gpu | typography research | R68 F01/F07: integrate Space Grotesk with kerning and GPU glyph transforms |
| [#189](https://github.com/devfelipenunes/zolvency-labs/pull/189) | research/r67-motion-physics | preview/r67-curved-motion | typography research | R67 integration: curved character choreography in the real facility |
| [#188](https://github.com/devfelipenunes/zolvency-labs/pull/188) | preview/r66-art-direction-selected | research/r67-gpu-benchmark | typography research | R67 F07/F08: matrix-palette GPU prototype and measured baseline |
| [#187](https://github.com/devfelipenunes/zolvency-labs/pull/187) | preview/r66-art-direction-selected | research/r67-transition-anchor | typography research | R67 F05/F06: persistent character transitions and spatial candidate gates |
| [#186](https://github.com/devfelipenunes/zolvency-labs/pull/186) | preview/r66-art-direction-selected | research/r67-motion-physics | typography research | R67 F03/F04: curved choreography and offline impulse chains |
| [#185](https://github.com/devfelipenunes/zolvency-labs/pull/185) | preview/r66-art-direction-selected | research/r67-font-art | typography research | R67 F01/F02: Space Grotesk atlas and readability metrics |
| [#184](https://github.com/devfelipenunes/zolvency-labs/pull/184) | preview/r65-architecture-material | preview/r66-art-direction-selected | legacy research | R66: selected Precision Machinery direction and concise composition |
| [#183](https://github.com/devfelipenunes/zolvency-labs/pull/183) | research/r65-kinetic-architecture | preview/r65-architecture-material | legacy research | R65 E1/E2/E3: material, world-space glyph audition and character matching |
| [#182](https://github.com/devfelipenunes/zolvency-labs/pull/182) | preview/r64-glyph-choreography | research/r65-kinetic-architecture | legacy research | R65: Kinetic Architecture — Three.js reference research and art direction (#90 #145 #100) |
| [#181](https://github.com/devfelipenunes/zolvency-labs/pull/181) | preview/r63-living-type-three | preview/r64-glyph-choreography | legacy research | R64: every glyph choreographed in XYZ, opaque spatial transitions (#90 #145 #100) |
| [#180](https://github.com/devfelipenunes/zolvency-labs/pull/180) | preview/v0.32-native-scroll-recovery | preview/r63-living-type-three | legacy research | R63: Three.js living typography opt-in with native-touch regression and A/B captures (#90 #145 #100) |
| [#179](https://github.com/devfelipenunes/zolvency-labs/pull/179) | docs/r62-text-motion-bible | research/r62-blender-typography-lab | legacy research | R62: Blender living typography experiment lab T01–T09 (#90 #145 #100) |
| [#178](https://github.com/devfelipenunes/zolvency-labs/pull/178) | preview/v0.32-native-scroll-recovery | docs/r62-text-motion-bible | legacy research | R62: Living Typography — Blender Text Motion Bible V1 (#90 #145) |
| [#177](https://github.com/devfelipenunes/zolvency-labs/pull/177) | preview/v0.32-flow-typography | preview/v0.32-native-scroll-recovery | legacy research | R60: fix native scroll lock regression after touch (#94 #115 #116) |
| [#176](https://github.com/devfelipenunes/zolvency-labs/pull/176) | preview/v0.32-touch-release | preview/v0.32-flow-typography | legacy research | R59: one extruded 3D mobile text composition, no duplicate HTML captions (#90 #145 #115) |
| [#175](https://github.com/devfelipenunes/zolvency-labs/pull/175) | preview/v0.32-mobile-gpu-ab | preview/v0.32-touch-release | legacy research | R59: touch-first camera control, cinematic release (#94 #115) |
| [#174](https://github.com/devfelipenunes/zolvency-labs/pull/174) | preview/v0.32-guided-scroll | preview/v0.32-mobile-gpu-ab | legacy research | R58: isolated mobile GPU resolution and glass experiments (#100 #116) |
| [#173](https://github.com/devfelipenunes/zolvency-labs/pull/173) | preview/v0.32-mobile-text-cost | preview/v0.32-guided-scroll | legacy research | R57: guided mobile cinematic scroll and contextual text (#94 #90 #115) |
| [#172](https://github.com/devfelipenunes/zolvency-labs/pull/172) | preview/v0.32-mobile-motion | preview/v0.32-mobile-text-cost | legacy research | R56: eliminate redundant mobile text traversal and retain glyph geometry on resize (#100 #115) |
| [#171](https://github.com/devfelipenunes/zolvency-labs/pull/171) | preview/v0.32-complete-startup | preview/v0.32-mobile-motion | legacy research | R56: mobile single render queue, bounded motion and resize continuity (#94 #100 #116) |
| [#169](https://github.com/devfelipenunes/zolvency-labs/pull/169) | main | research/v0.32-surface-map | legacy research | R54: actual geometry surface map before mounted typography (#145–152) |
