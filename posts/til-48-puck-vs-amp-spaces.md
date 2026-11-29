---
author: Dung Huynh
date: "11/29/2026 11:06 PM +0800"
hero_image: /static/til.jpeg
title: "#TIL 48 - Puck vs Amp Spaces"
description: Puck is Amp's personal meta-agent with no orb. It directs agents through connected tools. Spaces is the shared room with execution. The two halves are still separate products.
tag:
  - amp
  - puck
  - spaces
  - agents
---

Today I learned that [Puck](https://ampcode.com/docs/puck) is Amp's personal meta-agent. The detail that matters: it has no orb. It cannot run code. It works through connected tools and delegates execution to agents. That makes it the filesystem-less orchestrator [Joey Kudish asks Spaces to become](https://x.com/i/article/2126129855054184448).

Amp launched [Puck](https://ampcode.com/news/meet-puck) on 20 July 2026 as "your new meta-agent, your Amp helper". It is still an experiment. I [asked on X](https://x.com/jellydn/status/2127056039480873066) how it differs from Spaces; the docs give a hard line — the orb.

## What Puck does

It starts and steers agents, finds and archives threads, sends saved prompts by name ("ship it"), creates projects, and splits work across agents. It reads skills but cannot run their scripts. Plugins do not load. It can check GitHub and search Slack.

## Where to find it

- Web: `Ctrl+/` anywhere on ampcode.com
- TUI: `Ctrl+O` → `puck: open`, or `Ctrl+X` then `P`
- iOS / Android: sidebar → Puck; share an image to it
- macOS: Open in Separate Window, with the page behind it as context
- Windows: taskbar right-click → Open Puck
- Linux: tray menu, or `amp-desktop --puck`
- Slack: `@Amp` in a channel; each person gets their own Puck

Since July, Puck has gained voice calls (18 Aug), MCP access in and out (19 Aug, 13 Oct), separate conversations that go inactive after 72 hours (6 Oct), and car mode (21 Nov). There is also a gallery of 100+ Puck designs. The mascot is a brand asset, not a feature.

## Puck vs Space

|             | Puck                            | Space                                                      |
| ----------- | ------------------------------- | ---------------------------------------------------------- |
| Scope       | Personal                        | Shared room                                                |
| Shape       | Sidebar chat, one human         | Multiplayer chat with live thread cards                    |
| Execution   | No orb; direct tools, delegates | Threads in orbs or shared runners                          |
| Best for    | Quick asks, launching agents    | Directing many workstreams with a team                     |
| Credentials | Mine                            | Space acts as its owner; threads use their owner's account |

## Key takeaway

No orb means no execution. Puck cannot run a script, test a change, or drive a build. Skills are read-only. Slack DMs are invisible to it.

Puck is fast and personal but cannot touch a machine. [Spaces](https://ampcode.com/news/spaces) can execute and are multiplayer, but spin an orb for almost everything. The missing product is the merge: direct tools inside a shared room. That answers ask #1 in Kudish's article without inventing anything.

Try it: open ampcode.com, press `Ctrl+/`, ask "check my active threads and tell me which ones need input."
