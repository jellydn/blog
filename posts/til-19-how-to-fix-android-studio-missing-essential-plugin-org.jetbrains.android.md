---
author: Dung Huynh
date: "10/12/2021 1:37 AM +0800"
hero_image: /static/til.jpeg
title: "#TIL 19 - How to fix Android Studio missing essential plugin org.jetbrains.android"
description: Fix Android Studio missing essential plugin org.jetbrains.android by deleting disabled_plugins.txt
tag:
  - android studio
  - flutter
---

Today I learned how to fix the "missing essential plugin org.jetbrains.android" error after an Android Studio upgrade. Upgrades sometimes write plugin names to `disabled_plugins.txt` even though they're required for Android development.

## Remove the disabled plugins file

```sh
cd ~/Library/Application\ Support/AndroidStudio*.*
rm disabled_plugins.txt
```

Restart Android Studio. Adjust version number in path as needed. Deleting that file lets Android Studio re-enable the bundled Android plugin on next launch.

## Key takeaway

Deleting `disabled_plugins.txt` restores the bundled Android plugin on the next launch.
