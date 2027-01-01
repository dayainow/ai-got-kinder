# AI Got Kinder · v0.2.0-preview.3

[한국어 시작하기](START.ko.md) · [English setup](START.md) · [Skill instructions](skill/got-kinder/SKILL.md)

## 확인할 점이 먼저 나올 때

- **뜻이 달라진 초안:** 약속이나 거절처럼 달라진 내용을 먼저 짚고, 복사할 문장은 따로 보여 줍니다.
- **특정 질문:** 예산 금액을 물었다면 원문에 금액이 있는지만 답합니다. 적혀 있지 않다고 미정이라고 단정하지 않습니다.
- **일반 다듬기:** 보낼 문장이 먼저입니다. “문장만”이라고 하면 설명과 제목을 생략하도록 했습니다.

말투만 부드럽게 바꿔 달라고 해도 원문과 거의 같은 답이 나올 수 있습니다. 날짜가 공지일인지 행사일인지, 누가 무엇을 약속했는지 보내기 전에 직접 살펴보세요.

## What changed

A material change in a supplied AI draft, or a question about a specific detail, now gets a short **Check** before the replacement **Draft**. For ordinary rewrites, the message comes first. Ask for just the text to skip labels and commentary. The instructions distinguish the person writing from the person receiving a message, and the time an announcement is made from the date it describes.

## Evidence for this package

- **Internal exercise, not a live host benchmark.** A model read the skill and examples and generated 36 Korean/English responses in a batch. Thirty prompts revisited earlier cases; six were new. Two AI reviewers from the same model family assessed the outputs. Neither flagged a clear meaning reversal in this set. In five cases at least one reviewer questioned the usefulness of the tone change. This is not an accuracy estimate or an independent human evaluation.
- **Length and order.** Across the same 18 prompts with a check, the median note length fell from 60.5 characters in an earlier internal iteration to 49.5, including spaces. Several changes can still need a longer explanation. In the final exercise 23 responses led with a check, nine with a draft, and four provided only the requested text.
- **Installation.** In an isolated Linux project, Codex CLI discovered the skill after extraction, stopped listing it on removal and recognized it after restoration. Switching from the previous public ZIP to this one and back restored the expected files. This tests discovery, not inference.
- **Claude web, 1 January 2027.** We uploaded this exact ZIP, selected `/got-kinder` manually in a fresh incognito chat for each of ten fictional messages (five Korean, five English; Opus 5.6, High), then removed the test copy. Each case came from the 36 above, not a new holdout. All ten returned a response in the requested order: seven Check first, two Draft first and one text only. We saw no clear reversal of the intended action. A planned pickup stayed definite, and permission to collect two signed forms stayed optional. This is one run, not a guarantee.
- **Limitations.** One English Check ran over 50 words. Another response correctly said the meeting date was unspecified, but the note could be misread as ruling out tomorrow. “I’ll tell you tomorrow” does not exclude a meeting tomorrow.
- **Not verified for this ZIP:** automatic activation, Claude desktop, Claude Code, Codex model responses, ChatGPT import and native Windows or macOS pasting.

## 검증 범위

가상 문장 36건 중 30건은 재시험, 6건은 새 문항이었습니다. 스킬 지침을 읽은 모델이 작성하고 같은 계열의 AI 두 개가 검토했습니다. 두 평가자가 이 표본에서 뚜렷한 의미 오류를 지적하지는 않았지만, 5건은 말투가 충분히 나아졌는지 의견이 갈리거나 미흡했습니다. Codex CLI에서는 모델 응답이 아닌 설치·제거·복원과 버전 전환 시 스킬 인식만 확인했습니다.

**Claude 웹 시험 · 2027년 1월 1일.** 같은 설치 파일을 올리고 위 36건 중 한국어 5건과 영어 5건을 골랐습니다. 매번 새 시크릿 채팅에서 `/got-kinder`를 직접 선택했습니다(Opus 5.6, 높음). 시험 후 사본을 제거했습니다. 확인 먼저 7건, 보낼 문장 먼저 2건, 문장만 1건으로 모두 요청한 형식이었습니다. 이번 표본에서는 핵심 의도가 뒤집힌 초안을 발견하지 못했습니다. 이전에 약해졌던 “오늘 찾으러 갈 거라서”가 이번에는 그대로 남았습니다.

영어 확인 문구 하나는 50단어가 넘었습니다. 또 “내일”은 회의 시간을 알려 주는 날이라고 짚었지만, 내일 회의가 열릴 가능성까지 배제하는 듯 읽힐 수 있었습니다. 한 번씩 시험한 결과로 의미 보존이나 자동 실행을 보장할 수 없습니다.

## Install file

`AI-Got-Kinder-skill-preview.3.zip` · 6,809 bytes · SHA-256:

```text
14796fe0de6c9be7cf97ad188decdeef4ce8595643ea23b56b6d9f1b4ac0c2d5
```

The website embeds the same two Markdown files as a ZIP. The examples are authored. No model runs in the page. The optional review gate covers the app’s copy button, not operating-system clipboard shortcuts. [Local UI checks](DESIGN-REVIEW.md).

## Previous versions

The [previous release](https://github.com/dayainow/ai-got-kinder/releases/tag/v0.2.0-preview.2) remains available for rollback. Its [six-case Claude results](https://github.com/dayainow/ai-got-kinder/blob/v0.2.0-preview.2/RELEASE-NOTES.md) belong only to that earlier skill. The earlier website-only refresh was not a new skill release.
