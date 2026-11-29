---
author: Dung Huynh
date: "02/22/2022 11:33 AM +0800"
hero_image: /static/til.jpeg
title: "#TIL 23 - Restart Mac OS X coreaudio daemon"
description: Restart macOS coreaudiod when audio stops working after sleep or system updates
tag:
  - macosx
---

Today I learned that I can restart macOS audio by killing the stuck `coreaudiod` daemon. After sleep/wake cycles or OS updates, the audio daemon can hang while apps still think output is available.

## The fix

```sh
sudo kill $(ps -ax | grep 'coreaudiod' | grep 'sbin' | awk '{print $1}')
```

macOS respawns `coreaudiod` automatically once you kill the stuck process — no reboot needed.

## Key takeaway

A hung `coreaudiod` does not need a reboot. Kill the process and macOS brings audio back on its own.
