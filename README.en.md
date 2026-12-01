# dsh-skill-runner

> **Run a skill in one click.** Browse every installed skill, grouped by category — clicking a card actually *submits* the task to the current session, not just fills the composer.

![status](https://img.shields.io/badge/DSH->=0.2.2--rc.1-blue) ![license](https://img.shields.io/badge/license-MIT-green) ![npm](https://img.shields.io/npm/v/dsh-skill-runner) ![downloads](https://img.shields.io/npm/dm/dsh-skill-runner) ![stars](https://img.shields.io/github/stars/chenghuaian0721/dsh-skill-runner) ![release](https://img.shields.io/github/v/release/chenghuaian0721/dsh-skill-runner)

[简体中文](README.md) · English

## How it differs from `dsh-skill-launcher`

There is a package with a similar name (V1.0.1, by zhuyu1992) whose description reads:

> fills a skill's invocation instruction into the composer **without sending it**

**It fills but never sends — you press Enter yourself. This one delivers.**

| | dsh-skill-launcher | **dsh-skill-runner** |
|---|---|---|
| Browse / group / search | ✅ | ✅ |
| Chinese descriptions | ✅ | ✅ (70 built-in) |
| Fill the composer | ✅ | ❌ |
| **Actually deliver to the session** | ❌ | ✅ via `agent.followup` |
| Send a task along with it | ❌ | ✅ |
| Slash command | — | `/run <skill> [task]` |

## Install

Requires `dsh-skill-mcp-panel` first (the skill list comes from its `remote.skillsViewer`).

```bash
dsh plugin --profile desktop add dsh-skill-runner
```

Restart DSH. A **Skill Launcher** row appears in the sidebar (⚡).

## Usage

Panel: click ⚡ → search or browse → click a card → optionally add a task → Run.

Command:

```
/run hunt-idor audit this /api/users/{id} endpoint
/run easy-search
```

## How it works

It never touches the composer and never calls a model directly:

```
click card
  → remote.commands.execute(sessionId, "/run hunt-idor ...", [])
    → the /run handler in index.js
      → agent.followup({ role: "user", content: [...] })
        → an ordinary user message lands in the session
          → the model loads the skill itself
```

Identical to typing it by hand, minus the typing.

## Requirements

- **DSH** `>=0.2.2-rc.1 <0.3.0-0`
  A prerelease host must be named in the range: `>=0.2.0` does **not** match `0.2.2-rc.3`, and the plugin is skipped silently.
- **dsh-skill-mcp-panel** — required, supplies the skill list.
- Host `commands` service — used to register `/run`.

## Permissions

No file reads, no network, no processes. It reads the skill list (through dsh-skill-mcp-panel) and posts one text message to the current session.

## License

MIT
