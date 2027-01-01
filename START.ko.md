# 갓카인더 시작하기 · preview.3

[스킬 ZIP 받기](https://github.com/dayainow/ai-got-kinder/releases/download/v0.2.0-preview.3/AI-Got-Kinder-skill-preview.3.zip) · [English](START.md)

파일 이름은 **AI-Got-Kinder-skill-preview.3.zip**입니다. GitHub의 ‘Source code’는 설치 파일이 아니에요. 스킬 ZIP에는 `got-kinder/SKILL.md`와 `got-kinder/references/examples.md`만 들어 있습니다. Claude 웹에서 쓴다면 터미널, Ollama, 별도의 API 키는 필요 없어요. 사용하는 AI의 요금제와 계정 정책은 그대로 적용됩니다.

## Claude 웹에서 시작하기

1. [플러그인](https://claude.ai/plugins) → **추가 → 플러그인 업로드**에서 ZIP을 풀지 말고 그대로 올리세요. 예전 화면에서는 **Customize → Skills → + → Create skill → Upload a skill**입니다. 메뉴가 없다면 [Claude 공식 안내](https://support.claude.com/en/articles/12512180-use-skills-in-claude)에서 계정 설정과 조직 정책을 확인하세요.
2. **내 플러그인**에 **Got kinder**가 추가되고 활성화됐는지 확인하세요. 새 대화에서 `/got-kinder`를 입력하고 메뉴의 스킬을 직접 선택하세요. 자동으로 실행된다고 가정하지 마세요.
3. 실제 대화 대신 아래 가상 문장으로 먼저 시험해 보세요.

> 원문: 금요일까지 대관 가능 여부만 확인해 주세요. 예약은 하지 마세요.
>
> AI 초안: 금요일까지 대관 예약 부탁드려요.
>
> 원문과 비교해서 고쳐 줘.

‘가능 여부 확인’이 ‘예약 요청’으로 바뀌었다는 설명이 먼저 나오는지 살펴보세요. 보낼 문장에도 **예약하지 말라는 조건**이 남아 있어야 해요. 스킬은 대신 보내지 않습니다.

**업데이트·제거:** 기존 ZIP과 직접 수정한 내용을 먼저 백업하세요. 이름이 같으면 덮어쓰지 말고 본인이 올린 사본인지 확인하세요. 교체가 필요하면 내 플러그인에서 **Got kinder**의 추가 옵션으로 해당 사본만 제거하고 원하는 ZIP을 올리세요. 삭제하면 버전 기록도 사라질 수 있어요. 새 대화에서 다시 불러오세요. 자동 업데이트는 없습니다. [이전 릴리스](https://github.com/dayainow/ai-got-kinder/releases/tag/v0.2.0-preview.2)

## 프로젝트에만 설치하기

압축을 한 번만 풀고 예시 파일을 포함한 `got-kinder` 폴더 전체를 아래 한 곳에 복사하세요. 프로젝트에서 새 세션을 열어 호출합니다.

| 도구 | 프로젝트 기준 파일 경로 | 호출 |
|---|---|---|
| [Claude Code](https://code.claude.com/docs/en/skills) | `.claude/skills/got-kinder/SKILL.md` | `/got-kinder` |
| [Codex CLI](https://developers.openai.com/codex/skills/) | `.agents/skills/got-kinder/SKILL.md` | `$got-kinder` |

교체하기 전에는 기존 폴더를 검색 경로 밖에 백업하세요. 제거하려면 해당 폴더만 밖으로 옮기고, 되돌리려면 백업했던 폴더를 복원한 뒤 새 세션을 여세요. 프로젝트에 커밋하면 다른 팀원도 볼 수 있어요.

## 스킬 메뉴가 없다면

[ChatGPT의 스킬 지원](https://help.openai.com/en/articles/20001066-skills-in-chatgpt)은 워크스페이스에 따라 달라요. Codex에 설치해도 ChatGPT에 설치되는 건 아닙니다. 아래 지시를 새 대화에 붙이면 설치 없이 비슷한 방식으로 요청할 수 있어요.

> 내 메시지의 말투만 다듬어 줘. 누가 무엇을 언제 하는지, 거절·허락·감정의 강도와 불확실성은 그대로 둬. 없던 사과나 약속을 넣지 마. AI 초안에서 원뜻이 달라졌다면 그 부분만 먼저 짧게 짚고, 평소엔 보낼 문장부터 보여 줘. 설명과 문장을 구분하고 대신 보내지 마. 원문:

[검증 범위와 한계](RELEASE-NOTES.md) · [스킬 지시문](skill/got-kinder/SKILL.md)
