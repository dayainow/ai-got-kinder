# AI Got Kinder · 갓카인더

**“갈 수 있어”를 “갈게”로 바꾸지 않도록.** 한국어와 영어로 쓴 메시지의 말투를 다듬고, AI 초안이 원래 뜻과 달라진 부분을 짚어 주는 스킬입니다.

[설치용 ZIP 받기](https://github.com/dayainow/ai-got-kinder/releases/download/v0.2.0-preview.3/AI-Got-Kinder-skill-preview.3.zip) · [예시 보기](https://dayainow.github.io/ai-got-kinder/) · [설치·업데이트·제거](START.ko.md) · [English](README.md)

## 거절했는데, 약속이 생겼다면

> **원문**　이번 주는 못 가. 다음 주에도 갈지는 모르겠어.
>
> **AI 초안**　이번엔 아쉽지만 다음 주에 꼭 갈게.

**확인할 점**

‘다음 주에도 갈지는 모르겠어’가 ‘다음 주에 꼭 갈게’라는 약속으로 바뀌었어요. 원문에 없던 아쉬움도 덧붙었어요.

**보낼 문장**

이번 주는 못 가. 다음 주에도 갈 수 있을지는 아직 모르겠어.

위 대화는 사용법을 보여 주려고 만든 예시입니다. 실제 답변은 모델마다 다를 수 있어요.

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
