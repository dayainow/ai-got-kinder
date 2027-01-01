# Preview.3 · local checks

The Korean and English pages retain the previous layout. Updated examples and setup copy accompany the new skill ZIP. The screenshots in media/ use fictional text.

| Check | Result | Scope |
|---|---|---|
| Unit suite | 28 passed | Includes ZIP source matching and embedded file identity |
| Review workflow | 40 passed | Keyboard and clipboard behavior, including delayed writes and denied access |
| Layout and download | 12 passed | Korean and English × widths 320, 390 and 1280 × file and loopback HTTP |
| Pages simulation | Both languages passed | Loopback path and offline download; no live GitHub deployment |

The local browser runs used Linux headless Chromium. A paste into another browser tab is not native editor verification. No model was run by the page. See the [release notes](RELEASE-NOTES.md) for separate skill evaluation.

---

## Website refresh archive · December 2026

The following notes refer to the earlier website-only update. For the current skill and its limits, see [release notes](RELEASE-NOTES.md).

Base: public `v0.2.0-preview.2`; commit `cd394ba7561563cb0f7d2477cdc25301f80963af`. The skill ZIP is unchanged.

## Visual review before publication
Baseline: the published tag v0.2.0-preview.2, commit cd394ba7561563cb0f7d2477cdc25301f80963af. The installable ZIP and skill files did not change. This refresh does not create a new skill release.
- 1. Compared the baseline with the first new hero. Removed the FIELD EDITION/FIELD NOTES furniture and oversized slogan; moved the two message versions ahead of the setup notes. The first draft still had a generic title and a missing arrow glyph.
- 2. Rendered the revised hero in Korean and English. Replaced the generic title with the selected conversation, used inline SVG for the arrow, and reflowed the draft into meaningful sentences. The 320px download label still wrapped.
- 3. Inspected the work example at 320/390px. Kept the install action on a single line, removed the ornamental case number, and marked the phrase the reader should check. Shortened the Korean work title to avoid an orphaned final word.
- 4. Read the comparison screen at desktop and mobile widths. Moved the real command and an explicit “written example, not live AI” label into the first viewport. Refined type, contrast and spacing in the review notice; made return/close secondary to user-approved copy.
- 5. Opened installation with the keyboard and reviewed both language layouts. The combined CLI instructions were dense; separated Claude Code and Codex with their own readable project paths and a backup reminder.
- 6. Revisited the complete landing, real-world trial note and all three examples after finishing. Confirmed 320px/mobile and desktop reflow with the final skin. The examples are authored; the separate Claude evidence is small and does not prove meaning preservation or automatic activation.

Reference: iA Writer (https://ia.net/writer), for showing a piece of writing at reading size instead of a large marketing claim. No assets, typefaces, screenshots or passages were taken from iA Writer. No external fonts or scripts are requested by the showcase.


## Final local browser verification

- 12 permutations: Korean and English; 320×568, 390×844 and 1280×900; offline file and localhost HTTP. No horizontal overflow in landing, opened setup, selected examples or review.
- Downloaded ZIP in every permutation matched the SHA-256 of the exact two-file release skill. Keyboard use tested for setup, choosing examples, and opening review.
- Copy remained disabled until approval; approved draft pasted exactly into an independent tab. Edit and language change prevented stale approval; reload cleared texts. Landing generated no app network traffic; loopback contexts had no persistence. No script or WebSocket errors.
- 26/26 unit tests and 40/40 existing browser review regressions passed. Those regressions cover literal pin mismatch, selected-span reconstruction, no overwrite of occupied fields, approval invalidation, clipboard-denial fallback, late callbacks and serialized actual clipboard writes. Both locales passed the existing Pages loopback smoke (not hosted HTTPS).
- Screenshot media show authored fictional examples, not live AI. Scope is Linux Chromium desktop viewport emulation, not actual device/native paste or assistive technology. This local review did not include hosted or model tests. Previously verified host results are in [release notes](RELEASE-NOTES.md).
