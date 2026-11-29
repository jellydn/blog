---
author: Dung Huynh
date: "07/06/2022 3:25 PM +0800"
hero_image: /static/til.jpeg
title: "#TIL 27 - Install Homebrew manually"
description: Install Homebrew to a local directory without sudo on restricted servers
tag:
  - brew
---

Today I learned how to install Homebrew without sudo when I only control my home directory. The default installer writes to `/usr/local` and needs admin rights.

## Install into a local directory

I clone the brew repo into a local folder and load its environment:

```sh
# Clone Homebrew
git clone https://github.com/Homebrew/brew homebrew

# Add to PATH
eval "$(homebrew/bin/brew shellenv)"

# Initialize
brew update --force --quiet
chmod -R go-w "$(brew --prefix)/share/zsh"
```

Adding `eval "$(brew shellenv)"` to my shell gives me the same package manager without touching system paths.

## Key takeaway

A local clone works around the missing sudo access. Keep the `eval "$(brew shellenv)"` line in the shell so the local install is ready to use.
