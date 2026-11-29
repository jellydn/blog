---
author: Dung Huynh
date: "04/29/2021 2:36 PM +0800"
hero_image: /static/til.jpeg
title: "#TIL 11 - Mac OSX - Open file from anywhere"
description: Run a trusted unsigned macOS app by removing its quarantine attribute
tag:
  - cli
  - macosx
---

Today I learned how to open a trusted unsigned macOS app by removing its quarantine attribute. Gatekeeper checks app signatures before launch and blocks software Apple has not notarized.

## Remove only the quarantine attribute

After you verify the app and its source, remove only that app's `com.apple.quarantine` attribute. This change is not automatically reversible, so avoid disabling Gatekeeper globally or recursively deleting every extended attribute.

```sh
# Inspect the app's extended attributes first
xattr /Applications/YourApp.app

# Remove only the quarantine attribute from this trusted app
xattr -dr com.apple.quarantine /Applications/YourApp.app
```

## Key takeaway

Inspect the extended attributes first, then remove `com.apple.quarantine` from that one trusted app instead of weakening Gatekeeper.
