# AI Got Kinder

**Did “maybe next week” just turn into a promise?**

AI Got Kinder helps you soften a message in Korean or English and check whether an AI rewrite still says what you meant.

**[Try 3 examples in your browser](https://dayainow.github.io/ai-got-kinder/)** · [Download the skill ZIP](https://github.com/dayainow/ai-got-kinder/releases/download/v0.2.0-preview.3/AI-Got-Kinder-skill-preview.3.zip) · [Setup](START.md) · [한국어](README.ko.md)

| | Message |
| --- | --- |
| Original | I can’t come this week. **I’m not sure about next week.** |
| AI draft | Sorry I can’t make it this week. **I’ll definitely be there next week.** |
| My revision | I can’t make it this week. **I’m still unsure about next week.** |

The draft added an apology and a promise. The revision keeps the refusal and leaves next week open.

This example is prewritten. The browser demo compares text locally, and the installed skill runs in your AI tool. Results vary by host and model.

## Use it where you write

1. In [Claude web](https://claude.ai/plugins), choose **Add → Upload plugin** and upload the skill ZIP as downloaded.
2. In a new chat, type `/got-kinder` and select **Got kinder** from the menu.
3. Paste your message. To compare two versions, label them **Original:** and **AI draft:**.

A regular rewrite leads with the draft. When the AI draft changes the meaning or you ask about a detail, the check comes first. Add **“Just the message”** to skip the commentary.

![Worked example of declining an invitation and downloading the skill](media/en-home.png)

## What runs where?

The website shows three examples and an optional side-by-side editor. It does not run a model or send messages. Open `OPEN.html` locally to use it offline. The [hosted page](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection) is served by GitHub, which logs visitor IP addresses. When you use the installed skill, your AI provider processes your input.

**preview.3 is for human review.** Check dates, refusals, permissions and emotional intensity yourself before sending. See the [release notes](RELEASE-NOTES.md) for the exact scope of testing.

[Prompt fallback](START.md) · [Read the skill](skill/got-kinder/SKILL.md) · [Report a fictional example](BUG-REPORT.md) · [Contributing](CONTRIBUTING.md) · [Security](SECURITY.md) · [MIT](LICENSE)

If this helped, **star this repository** to find it again. · [Built by Daeui Hong](https://github.com/dayainow)
