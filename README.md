# Clean-Progress

An agents panel for Claude Code (`/agents-info`). It shows what the main session and its sub-agents are doing, with progress bars, and keeps tool calls out of the chat.

A fork of [savvy-progress 1.2.1](https://github.com/johnnyvizz/claude-kit/tree/main/plugins/savvy-progress) by johnnyvizz (MIT).

## Install

```
claude plugin marketplace add CStickler/clean-progress
claude plugin install clean-progress@clean-progress
```

Then run `/reload-plugins` or start a new session. The panel opens by itself.

**Optional, for VS Code:** `claude plugin install hide-thoughts@clean-progress`. At session start it turns on VS Code's new look (`claudeCode.newLook` in your VS Code user settings, only if you haven't set it), which folds away short empty "Thought for Ns" rows. Reload the VS Code window once after. See [Hide-Thoughts/README.md](Hide-Thoughts/README.md).

If you also have the upstream `savvy-progress@claude-kit`, disable it: both use the `/agents-info` command.

## What it shows

- **Lead Agent:** the main session's current job, with its own bar. A turn that makes 2 or more tool calls becomes a job by itself, named in 2 to 5 words by Haiku (a fraction of a cent per job, counted in `/cost`). The session can also report a planned job with the `step` tool.
- **Git History:** each `git commit`, `push` or `pull` the main session runs gets its own row, green when done, red if it failed. The last 3 stay.
- **Sub-Agents:** running and planned sub-agents, with model, step count, time, context, tokens and cost. Finished ones leave the list; their cost and tokens still count in the totals at the top.
- **Partial success:** a job or sub-agent that finishes short of its planned steps shows an amber bar filled as far as it got, with a `~` mark.
- **Smooth, long bars** with no gaps between cells, filling in eighths of a cell, up to 40 cells wide in the terminal.
- **Click a row** to open that session's tool calls and notes above the prompt (a Git History row shows its command and result). Rows light up softly on hover.
- **Click a section heading** (Lead Agent, Git History, Sub-Agents) to fold it.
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
| `autoOpen` | `savvy` | `any` also opens the panel when any sub-agent starts. |
| `language` | `auto` | `en`, `ru` or `he`. |

## Licence

MIT. See [LICENSE](LICENSE).
