# AI Got Kinder · 갓카인더

**“다음 주는 아직 모르겠어”가 어느새 약속이 됐나요?**

갓카인더는 한국어와 영어 메시지의 말투를 다듬고, AI가 고친 문장을 원문과 비교해 뜻이 달라진 부분을 짚어 주는 스킬입니다.

**[설치 없이 예시 3개 보기](https://dayainow.github.io/ai-got-kinder/)** · [설치용 ZIP 받기](https://github.com/dayainow/ai-got-kinder/releases/download/v0.2.0-preview.3/AI-Got-Kinder-skill-preview.3.zip) · [설치·업데이트·제거](START.ko.md) · [English](README.md)

| | 메시지 |
| --- | --- |
| 원문 | 이번 주는 못 가. **다음 주는 아직 모르겠어.** |
| AI 초안 | 이번 주는 못 가서 미안해. **다음 주엔 꼭 갈게.** |
| 직접 고친 문장 | 이번 주는 가기 어려워. **다음 주는 아직 잘 모르겠어.** |

AI 초안에 원래 없던 사과와 약속이 생겼어요. 마지막 문장은 이번 주 초대는 거절하면서 다음 주 일정은 열어 둡니다.

직접 작성한 예시입니다. 웹에서는 브라우저 안에서 두 문장을 비교하고, 설치한 스킬은 사용하는 AI 도구에서 실행됩니다. 결과는 모델마다 달라질 수 있어요.

## 평소 쓰는 채팅에서 시작하세요

1. [Claude 플러그인](https://claude.ai/plugins)에서 **추가 → 플러그인 업로드**를 열고 설치용 ZIP을 그대로 올리세요.
2. 새 대화에서 `/got-kinder`를 입력한 뒤 메뉴에서 **Got kinder**를 선택하세요.
3. 다듬을 글을 붙이세요. 비교하려면 **원문:**과 **AI 초안:**을 구분해 넣으세요.

일반 요청에는 보낼 문장이 먼저 나옵니다. AI 초안에서 뜻이 달라졌거나 특정 내용을 물었다면 확인할 점부터 보여 줍니다. 설명이 필요 없을 땐 **“문장만 줘”**라고 덧붙이세요.

![친구의 초대에 답하는 예시와 스킬 다운로드](media/ko-home.png)

## 웹에서는 무엇을 할 수 있나요?

친구 초대, 업무 요청, 중고 거래 예시를 보거나 두 문장을 직접 대조할 수 있어요. 웹페이지는 AI를 실행하거나 메시지를 보내지 않습니다. 로컬에서 쓰려면 `OPEN.html` 하나만 열면 됩니다. [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection)에 방문하면 GitHub가 IP를 기록합니다. 스킬에 입력하는 글은 사용하는 AI 서비스가 처리합니다.

**preview.3은 직접 검토하는 실험판입니다.** 말투를 다듬어도 날짜, 거절, 허락, 감정의 강도는 원문과 대조하세요. 이번 버전의 검증 범위는 [출시 노트](RELEASE-NOTES.md)에서 확인할 수 있어요.

[설치 없이 쓸 지시문](START.ko.md) · [스킬 원문](skill/got-kinder/SKILL.md) · [가상 예문으로 오류 제보](BUG-REPORT.md) · [기여](CONTRIBUTING.md) · [보안](SECURITY.md) · [MIT](LICENSE)

다시 쓰고 싶다면 이 저장소에 **Star**를 눌러 두세요. · [만든 사람 홍대의](https://github.com/dayainow)
