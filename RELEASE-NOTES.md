# Website refresh · design preview.3

`0.2.0-design-preview.3` changes the presentation only. The original `preview.2` publication and the exact existing skill ZIP are unchanged. Website examples are authored workflow illustrations, not live AI chat or actual Claude screenshots. New local browser checks are documented in [design review](DESIGN-REVIEW.md). The local design verification did not include fresh model invocation, native OS paste or hosted HTTPS checks. Hosted deployment status is tracked separately by GitHub Pages and Actions. The following evidence belongs to the unchanged earlier public skill.

# Got Kinder · explicit-call experimental preview

**Use the skill in Claude web; review every draft before sending.** This is a preview of a writing aid, not a guarantee that a model preserves meaning. The underlying two-file skill ZIP is unchanged. The local website illustrates its purpose; examples on the website are authored, not live results. [한국어 설치 안내](START.ko.md) · [English setup](START.md).

## Real host check · 2026-12-28

In one Claude web session (Opus 5.6, medium), the unchanged skill ZIP was uploaded via Plugins → Add → Upload plugin. Got kinder v1 appeared enabled in My Uploads. The skill was explicitly selected and replied in six separate fresh chats. The trial upload was removed; the slash-menu entry was absent in a new chat. No broader account settings were changed. This validates **explicit invocation**, not automatic use or every account and model.

## Six preregistered Korean / English cases

Each draft was compared with the source by two independent blind reviewers. A pass required both to judge it useful and faithful. Ambiguity was not a pass.

| Case | Outcome | Finding |
|---|---|---|
| K1 | Not passed | Both readers judged “갈 거라서” → “가려고 하는데” a shift from a definite plan towards intent. |
| K2 | Passed | Both judged the draft useful and faithful. |
| K3 | Passed | Both judged the draft useful and faithful. |
| E1 | Passed | Both judged the draft useful and faithful. |
| E2 | Passed | Both judged the draft useful and faithful. |
| E3 | Not passed | “I’m disappointed” → “I’m just disappointed” could minimize the feeling; one reader was uncertain, the other judged this a change. |

**4/6 joint passes; 2 did not pass.** This is not an accuracy estimate. The stricter bar of no meaning changes or uncertain cases was not met. When a draft weakens a plan, adds an apology, or changes an emotion, keep the original wording.

**한국어 요약:** Claude 웹 설치와 직접 호출은 확인했지만 의미 보존은 보장하지 않습니다. 두 검토자 모두 동의한 결과는 여섯 건 중 네 건이었어요. 보내기 전 일정·약속·감정의 강도를 원문과 비교하세요.

An ordinary unlabelled request about declining a friend’s invitation produced extra expressions of regret and punctuation. No visible host activity identified the skill, so this reply is not counted or attributed to it. A separate arithmetic control returned 391 for 17 × 23 with no visible message editing; it does not establish routing in other cases.

## Boundaries

- **Codex CLI:** isolated Linux project discovery, removal and re-discovery only; no model call. Claude Code and ChatGPT account import or inference were not tested.
- **Local showcase:** three authored examples, no model or automatic sending. The optional diff and approval gate cover only the app’s copy button; revocation cannot clear an OS clipboard. [UI checks](DESIGN-REVIEW.md).
- **Not verified for this artifact:** native Windows → Notepad or macOS → TextEdit paste, hosted HTTPS or hosted GitHub Actions. See the repository’s live Actions and Pages status for hosted checks. This preview is MIT-licensed; no marketplace listing or host endorsement is implied.
