# Install AI Got Kinder · preview.3

[Get the skill ZIP](https://github.com/dayainow/ai-got-kinder/releases/download/v0.2.0-preview.3/AI-Got-Kinder-skill-preview.3.zip) · [한국어](START.ko.md)

Choose **AI-Got-Kinder-skill-preview.3.zip**, not GitHub’s “Source code” archive. The install ZIP contains only `got-kinder/SKILL.md` and `got-kinder/references/examples.md`. No app server, Ollama, extra API key or terminal is needed for Claude web. Your host’s plan and policies still apply.

## Claude web

1. Open [Plugins](https://claude.ai/plugins) → **Add → Upload plugin**. Upload the ZIP intact. If you still see **Customize**, use **Skills → + → Create skill → Upload a skill**. Check the [Claude setup guide](https://support.claude.com/en/articles/12512180-use-skills-in-claude) if upload is unavailable.
2. Check that **Got kinder** appears in your plugins and is enabled. In a fresh chat type `/got-kinder` and choose the matching menu entry. Don’t rely on automatic activation.
3. Try a made-up example before entering anything sensitive:

> Original: Please share the recording after the event.
>
> AI draft: Please share the recording with me after the event.
>
> Compare them and offer a closer draft.

Look for the added recipient “with me.” The original never says who should receive it. Review the result before sending it yourself.

**Updating or removing:** keep the previous ZIP and any edits before changing a skill. If you see a name conflict, stop and verify which copy is yours. Remove only your own **Got kinder** upload via its options menu if needed. Deleting it may also delete its version history. Upload the desired ZIP and start a new chat. There is no automatic update. [Previous release](https://github.com/dayainow/ai-got-kinder/releases/tag/v0.2.0-preview.2).

## Project installation

Unzip once. Copy the entire `got-kinder` folder, including its examples, into **one** location below. Open a new session in the project.

| Tool | File relative to project root | Invoke |
|---|---|---|
| [Claude Code](https://code.claude.com/docs/en/skills) | `.claude/skills/got-kinder/SKILL.md` | `/got-kinder` |
| [Codex CLI](https://developers.openai.com/codex/skills/) | `.agents/skills/got-kinder/SKILL.md` | `$got-kinder` |

To update, move your existing folder outside the discovery path before copying the replacement. Move it out to uninstall, or restore your backup to roll back. Start a fresh session. Project files can become visible to collaborators if committed.

## No skill menu?

For [ChatGPT](https://help.openai.com/en/articles/20001066-skills-in-chatgpt), availability depends on your workspace. A Codex installation is not a ChatGPT installation. Paste the following instruction into a new chat for a lightweight alternative, not an installation:

> Soften my message without changing who does what, when, or how firmly. Preserve refusals, permissions, emotional intensity and uncertainty. Don’t invent apologies or promises. If an AI draft changes my meaning, briefly flag the difference first. Otherwise lead with the rewrite. Keep the draft separate and never send it. Original:

[Release notes and verification](RELEASE-NOTES.md) · [Read the instructions](skill/got-kinder/SKILL.md)
