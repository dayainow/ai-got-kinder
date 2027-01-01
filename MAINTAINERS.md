# Maintaining AI Got Kinder

## Review locally

1. In a clean checkout on Node 22+, run `node --test` and `node tools/verify-ci.mjs --checkout`. An extracted source archive without a Git directory uses `node tools/verify-ci.mjs`. No dependency installation is needed for these checks.
2. On intentional changes, compare the ZIP contents with both source files under `skill/got-kinder/`. An install ZIP contains only the folder’s SKILL.md and references/examples.md. Never package accounts, chats, clipboard contents, test logs or the repository itself as a skill.
3. Build with `node tools/build.mjs`. Confirm that OPEN.html and docs/index.html match byte for byte. Review the changes before replacing pinned hashes or regenerating SHA256SUMS. The manifest covers the fixed file list except itself; it is not a signature.
4. With Playwright and a local Chromium executable available, set CHROMIUM_PATH and run `node tools/pages-smoke.mjs` and `node tools/review-smoke.mjs OPEN.html ../review-checks`. Keep output outside the source tree. Check both languages, keyboard navigation, download bytes, long text and copy invalidation. Browser-to-browser paste does not prove native editor support.
5. With permission, exercise the exact ZIP on the intended host. Use fictional prompts in new chats. Test refusals, amounts, dates, permissions and conflicting AI drafts. Record separately whether the skill was selected, whether the rewrite is faithful and whether the check is useful. Do not overwrite existing installations.

## Publish only with the owner’s approval

- Keep existing tags and assets. Tag a reviewed revision and attach the exact ZIP as a **prerelease** asset. Check the filename, download URL, byte size and digest before directing people to it.
- Verify hosted checks and the GitHub Pages deployment separately. Serve only docs/. Confirm the hosted HTML and its downloaded ZIP match the reviewed builds. If they differ, stop promotion and investigate. Roll back using a reviewed revert and the previous release, never by reusing a tag for different bytes.
- Keep limitations in [release notes](RELEASE-NOTES.md). Never imply models always preserve meaning, trigger automatically or send on the writer’s behalf. Use only fictional examples in public [bug reports](BUG-REPORT.md).
