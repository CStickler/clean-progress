# Clean-Progress

An agents panel for Claude Code (`/agents-info`). It shows what the main session and its sub-agents are doing, with progress bars, and keeps tool calls out of the chat.

A fork of [savvy-progress 1.2.1](https://github.com/johnnyvizz/claude-kit/tree/main/plugins/savvy-progress) by johnnyvizz (MIT).

## Install

```
claude plugin marketplace add CStickler/clean-progress
claude plugin install clean-progress@clean-progress
```

Then run `/reload-plugins` or start a new session. The panel opens by itself.

If you also have the upstream `savvy-progress@claude-kit`, disable it: both use the `/agents-info` command.

## What it shows

- **Lead Agent:** the main session's current job, with its own bar. A turn that makes 2 or more tool calls becomes a job by itself, named in 2 to 5 words by Haiku (a fraction of a cent per job, counted in `/cost`). The session can also report a planned job with the `step` tool.
- **Git History:** each `git commit`, `push` or `pull` the main session runs gets its own row, green when done, red if it failed. The last 3 stay.
- **Sub-Agents:** running and planned sub-agents, with model, step count, time, context, tokens and cost. Finished ones leave the list; their cost and tokens still count in the totals at the top.
- **Partial success:** a job or sub-agent that finishes short of its planned steps shows an amber bar filled as far as it got, with a `~` mark.
- **Smooth, long bars** with no gaps between cells, filling in eighths of a cell, up to 40 cells wide in the terminal.
- **Click a row** to open that session's tool calls and notes above the prompt (a Git History row shows its command and result). Rows light up softly on hover.
- **Click a section heading** (Lead Agent, Git History, Sub-Agents) to fold it.
- **Short thoughts fold away in VS Code** (setting `hideThoughts`): at session start it turns on VS Code's new look (`"claudeCode.newLook": true` in your VS Code user settings, only if you haven't set it either way), which folds away short empty "Thought for Ns" rows. Reload the VS Code window once after. `off` never touches VS Code settings.
- **Tool calls leave the chat** and are logged in the panel instead. Questions to you and ctrl+o's full view still show them.

## Settings

Set these in Claude Code's plugin settings.

| Setting | Default | What it does |
|---|---|---|
| `openOnStart` | `on` | Open the panel when a session starts. |
| `promptBar` | `off` | Also draw a progress bar above the prompt. |
| `hideToolRows` | `hide` | `show` keeps tool calls in the chat too. |
| `autoJobs` | `on` | Turn busy turns into Lead Agent jobs by themselves. |
| `autoTitle` | `summary` | `prompt` names jobs with the start of your message instead of a Haiku summary. |
| `hideThoughts` | `on` | `off` never touches your VS Code settings. |
| `autoOpen` | `savvy` | `any` also opens the panel when any sub-agent starts. |
| `language` | `auto` | `en`, `ru` or `he`; `auto` means English. |

## What it hooks

Clean-Progress is a mod: everything it does runs from `hooks/register.tsx`. It reads only its own settings (and, with `hideThoughts` on, your VS Code user settings files) and keeps its state in Claude Code's plugin state, with no network calls except the Haiku title below.

- **Adds two tools and a command.** `progress` (savvy-flow progress) and `step` (a session's own job or a sub-agent's steps), and `/agents-info` to show or hide the panel. A call to `progress` or `step` is answered by the mod itself, since the mod is that tool; it only updates the panel.
- **Watches tool calls** (`tool.call`): logs each one under its session for the `>` view, counts calls for automatic jobs, and adds a Git History row for `git commit`, `push` or `pull`. It returns what Claude Code returns, unchanged.
- **Watches sub-agents** (`agent.spawn`, `turn.start`, `turn.step`, `turn.complete`): to draw their rows, steps, tokens, cost and time. Spawns and turns go on unchanged.
- **Draws** the panel (`Pane`), the `>` view above the prompt (`AbovePrompt`), and, with `hideToolRows` = `hide`, draws tool rows in the chat (`ToolUse`, `ToolResult`, `ToolGroup`) as nothing, so they show only in the panel. Questions to you, plan-mode switches and ctrl+o's full view are left alone.
- **Asks Haiku** for a 2 to 5 word job title once per request (`$.model.complete`), unless `autoTitle` is `prompt`. It's billed to your session and shows in `/cost`.

- **Edits VS Code settings** once per machine with `hideThoughts` on: it adds `"claudeCode.newLook": true` right after the opening `{` of each VS Code user settings file (Code, Insiders, VSCodium, OSS) that doesn't name the key, and leaves every other line as it was.

## Licence

MIT. See [LICENSE](LICENSE).
