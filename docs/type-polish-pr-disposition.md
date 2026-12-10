# Typography closeout — disposition of open experiments

Keep #293 (Sequence stability) and #295 (opt-in polish) as the release path. #271 remains separate historical documentation; #255/#258 concern independent KTX2 experiments and are not merged or discarded by this review.

Archive without merging (historical research, not part of frozen runtime scope):
- #169 surface-mounted signage survey; #178/#179 Blender motion lab; #187/#191/#192 persistent/world-space transitions; #200/#201/#204/#205 architectural guides and contact; #214 parallax pilot. The selected route is camera-relative extruded glyphs; these alternatives are not release requirements.
- #185 atlas research and #212 scene presence: the selected branch already uses the Space Grotesk atlas and scene presence runtime. Historical PRs need not be merged wholesale.
- #188 GPU prototype, #215/#217 diagnostic research, #216/#221 optimization experiments, #220/#222 pacing/docking: archive as unselected experiments, not proof of equivalence or performance.
- #219/#244/#245 earlier contrast, local lighting and portrait experiments: preserve as references; the release candidate owns the selected policies and #295 tests its new appearance.
- #246 old entry diagnostic, #266 docs-only CI probe: no release feature.

Closing an experimental PR does not delete its branch or imply that its unique changes are integrated. Reopen explicitly if future work requires it. No automatic merge or production promotion; #295 must pass its candidate-specific six-job matrix and review.
