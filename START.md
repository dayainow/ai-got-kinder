# Add Got Kinder to your AI

This private design candidate still uses the exact `preview.2` skill, not a new skill version. The download button in local `OPEN.html` saves that binary.

Download [the skill ZIP](https://github.com/dayainow/ai-got-kinder/releases/download/v0.2.0-preview.2/AI-Got-Kinder-skill-preview.2.zip), not the surrounding website source. `got-kinder/SKILL.md` is at the first folder level; the other file is its examples. No scripts or additional packages. The skill does not send on your behalf. Your AI provider processes what you type. Review drafts before use; when unsure keep your original.

* **[Claude chat](https://support.claude.com/en/articles/12512180-use-skills-in-claude)**: if enabled for your account, **Plugins → Add → Upload plugin** and choose the intact skill ZIP. Under **My Uploads**, check that **Got kinder** is enabled. Start a fresh chat, type `/got-kinder`, select the menu entry, then paste your original message. You can also supply an original and an AI draft to review together. Check the wording yourself. Upload, selection, response and removal were tested on Claude web, not the desktop app. Workspace policy and account settings apply; do not rely on automatic activation.
* **[Claude Code](https://code.claude.com/docs/en/skills)**: unpack `got-kinder/` to your project’s `.claude/skills/`. In a new session, type `/got-kinder` with a synthetic message. Package structure only; this host was not run here.
* **[Codex CLI](https://developers.openai.com/codex/skills/)**: unpack the folder to `.agents/skills/` in your project. Start a fresh session and use `$got-kinder`. Project-scope discovery was verified in an isolated Codex CLI project without invoking a model.
* **[ChatGPT](https://help.openai.com/en/articles/20001066-skills-in-chatgpt)**: check eligible workspace type and admin permission first. No personal account support or import is claimed here. If not available, use the instructions from SKILL.md in a new conversation; that is a prompt, not an installation.

**Update/uninstall**: back up the specific got-kinder folder outside the skill search path before changing it. Replace it to update or move it out to remove; then open a new session. For a Claude web upload, remove only **Got kinder** under **My Uploads**. In the test it no longer appeared in a fresh chat’s slash menu. Find updates in [GitHub Releases](https://github.com/dayainow/ai-got-kinder/releases). There is no remote installer, automatic update or host endorsement. [See the six-case results](RELEASE-NOTES.md).

The optional offline showcase lets you try a worked example and compare two texts without installing the skill. Open OPEN.html. Downloading from its primary button only saves the ZIP.
