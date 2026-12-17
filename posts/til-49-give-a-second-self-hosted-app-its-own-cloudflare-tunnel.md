---
author: Dung Huynh
date: "12/17/2026 9:55 AM +0800"
hero_image: /static/til.jpeg
title: "#TIL 49 - Give a second self-hosted app its own Cloudflare tunnel"
description: One named tunnel per self-hosted app, no config file, one command line. The catch is the process, not the routing. Kill the terminal and the hostname goes 502.
tag:
  - cloudflare
  - cloudflared
  - tunnel
  - self-hosted
  - docker
---

Today I learned how to put a second self-hosted app on the internet without touching the first one's tunnel. RomM already answers on `myromm.itman.fyi` through a named tunnel. BookOrbit runs on port 8765 on the same Mac, so it gets its own.

The whole thing is three commands. No `config.yml`, no ingress block.

```sh
cloudflared tunnel create books
cloudflared tunnel route dns books books.itman.fyi
cloudflared tunnel run --url http://localhost:8765 books
```

## What each step does

`create` writes credentials to `~/.cloudflared/<tunnel-id>.json` and registers the tunnel with the account from `cert.pem`. That origin certificate is the piece that makes this work at all; `cloudflared tunnel login` put it there months ago when the first tunnel was built.

`route dns` adds a CNAME from `books.itman.fyi` to `<tunnel-id>.cfargotunnel.com` and leaves it proxied. `dig +short` returns Cloudflare anycast addresses instead of the CNAME, which is how you know the proxy is on.

`run --url` is the shortcut. A named tunnel normally reads its routing from a config file; `--url` supplies a single origin instead, so `http://localhost:8765` is the only thing it will serve. cloudflared's own help says the recommended way for anything more is ingress rules in a config file. For one hostname and one port, the flag is the smaller thing.

## Why the origin never leaves this Mac

The origin is `localhost`. The tunnel daemon, the container, and the port all live on the same machine, so the app never needs a LAN address or a reverse proxy in front of it. TLS ends at the Cloudflare edge; the hop from edge to container is plain HTTP over the loopback. BookOrbit's `APP_URL` still points at `192.168.1.38:8765` for the Kindle on the same Wi-Fi, and it does not affect the public route today.

## Check it, then watch it die

```sh
cloudflared tunnel info books                          # connectors on 1xsin11, 1xsin17, ...
curl -o /dev/null -w '%{http_code}\n' https://books.itman.fyi/
```

`200` for the HTML shell and app-shaped JSON 404s on unknown `/api/*` paths mean requests reach the container. A Cloudflare 502 means the tunnel is not connected.

That last point is the catch. The tunnel lives exactly as long as the process. Ctrl-C in that terminal and `books.itman.fyi` starts returning 502 while the container happily keeps serving `localhost:8765`. So the tunnel goes in the same `just up` the app does, and it runs in the foreground:

```make
up: books tunnel

books:
    cd "{{ justfile_directory() }}" && docker-compose up -d

tunnel:
    cloudflared tunnel run --url http://localhost:8765 books
```

Three recipes, one target, same shape as the `~/Games` justfile. `just up` starts the stack, then blocks on the tunnel so the log stays visible. Run it inside tmux, or the tunnel dies with the window.

## Key takeaway

One named tunnel per app beats one shared tunnel with ingress rules when every app is a single hostname and a single port. You get isolation for free: restarting or breaking one tunnel does nothing to the other, and there is no shared config file to edit for the second app.

The trade-off is operational, not technical. Nothing here is a service. There is no Cloudflare Access in front of either hostname, so the app's own login is the only gate, and there is no launchd unit restarting the tunnel after a reboot. Both are one `launchd` plist and one Access policy away, and both are decisions I have not made yet.

Try it: `cloudflared tunnel create <name>`, route one hostname, run it with `--url`, then kill the terminal and watch the hostname fail. That failure is the lesson.
