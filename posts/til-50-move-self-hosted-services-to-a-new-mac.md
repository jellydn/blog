---
author: Dung Huynh
date: "12/26/2026 4:00 PM +0800"
hero_image: /static/til.jpeg
title: "#TIL 50 - Move self-hosted services to a new Mac"
description: RomM, BookOrbit, and OpenMausBot moved from one Mac to another with a few minutes of downtime each. The copy was easy. Database versions, home paths, tunnels, and one surprise restart were the real work.
tag:
  - macos
  - docker
  - cloudflared
  - self-hosted
  - migration
---

Today I learned what it takes to move my personal services from a work Mac to a personal Mac: RomM with MariaDB, BookOrbit with Postgres, and OpenMausBot. Books was down for about 2 minutes and Games for about 10. Copying the files was the easy part.

## Kiri runs the same compose files

The new Mac uses [Kiri](https://runkiri.com/) as its Docker-compatible runtime. `docker compose` worked through it unchanged. My justfiles still call `docker-compose` with a hyphen, so a two-line shim in `~/.local/bin` fixed that.

Kiri keeps named volumes inside its VM. To move RomM's MariaDB and metadata volumes, I piped `tar` over SSH from a throwaway container on the old Mac into one on the new Mac. A plain folder copy would have missed them.

## Copy warm, then copy short

The first rsync ran while everything was still serving. It skipped the live database files. At cutover, each service stopped, one final `rsync -aH --delete` sent only the changes, and the service started on the new Mac.

Both Macs ship openrsync, which has no ACL or xattr flags. Use `-aH`, not `-aHAX`.

## Stop the database, then pin the image

Stop the database cleanly before the final copy, and confirm it in the log: `database system is shut down` for Postgres, `Shutdown complete` for MariaDB. My first stop over non-interactive SSH did nothing, and one copy ran against a live Postgres. `docker stop -t 30` plus that log check fixed it.

Then pin every image by digest. A fresh `latest` on the new Mac pulled a newer BookOrbit than the one that wrote the data. I read the running digests with `docker image inspect` on the old Mac and pinned those, so no database upgraded by surprise.

## A tunnel can only live in one place

A named Cloudflare tunnel moves with its credentials. Copy them with mode 600 and never print them. Stop the tunnel on the old Mac first. If both machines run it, Cloudflare routes to both. The old Mac had three duplicate tunnel processes, so I checked that none were left before I started the new one. Each tunnel now runs from a launchd agent, not a terminal.

## The username changed, so the paths did too

The new user has a different name and a different UID. Hard-coded `/Users/<old>/...` paths in the RomM compose file and the bot's JSON config needed a rewrite, and BookOrbit's `PUID` changed to match `id -u`. The bot also stored absolute paths in its SQLite databases. The thread and runtime records got the same rewrite, after an `integrity_check` and a backup.

## Something restarted my stopped containers

About 90 seconds after I stopped RomM and MariaDB on the old Mac, a Docker client started them again. It was not the restart policy. I never found out which app did it. I stopped them again and copied the database a second time. Now I check that containers are still stopped right before the final copy, and right after it.

## Turn the manual setup into a script

OpenMausBot was a hand-built dev setup. I packaged it as a setup script plus an agent skill in [jellydn/my-ai-tools#504](https://github.com/jellydn/my-ai-tools/pull/504). I tested it on the second Mac with other ports, other launchd labels, and a temporary data folder, so it could not collide with a real install. That test found two small bugs before the real move, fixed in [#505](https://github.com/jellydn/my-ai-tools/pull/505).

The real move found more. [#506](https://github.com/jellydn/my-ai-tools/pull/506) pins the skill to the upstream commit the bot data needed and shrinks the pnpm patch to the two build scripts that matter. The bigger catch was launchd: `launchctl bootout` returns before the agent is gone, so a `bootstrap` right after it fails with "Input/output error" and leaves the agent down. [#507](https://github.com/jellydn/my-ai-tools/pull/507) waits until launchd has removed the agent, and [#508](https://github.com/jellydn/my-ai-tools/pull/508) keeps setup going when an agent exits on its own first.

## Never list processes that carry tokens

An unfiltered `pgrep -fl cloudflared` printed a tunnel token into the agent's output, because that daemon passed its token as a command-line argument. I had to rotate it. Use `launchctl list`, `lsof -i :<port>`, or output you cut short instead.

## Key takeaway

The data copy is a solved problem. The work is in what the data assumes: the database version, the home path, the UID, and which machine owns the tunnel. Check each one before you start the service on the new Mac.

Try it: before your next move, `grep -r "/Users/$USER"` your compose files and app data. Every match is a path you will need to rewrite.
