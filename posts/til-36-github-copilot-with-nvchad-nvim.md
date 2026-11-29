---
author: Dung Huynh
date: "01/03/2023 11:41 PM +0800"
hero_image: /static/til.jpeg
title: "#TIL 36 - Github Copilot with NvChad/Nvim"
description: Install and configure github/copilot.vim in Neovim with custom Ctrl-j/k/l keybindings
tag:
  - nvim
  - github copilot
---

Today I learned how to install `github/copilot.vim` in Neovim and take over its default keybindings. The Tab defaults conflict with snippet expanders in NvChad, so I map accept and cycle to `<C-j>`/`<C-k>`/`<C-l>`.

## Install the plugin

With packer/vim-plug:

```lua
use { "github/copilot.vim" }
```

## Bind the suggestion keys

Add this to init.lua:

```lua
-- Prevent default mappings
vim.g.copilot_assume_mapped = true

-- Custom keybindings
vim.keymap.set("i", "<C-j>", "<Plug>(copilot-next)", { nowait = true })
vim.keymap.set("i", "<C-k>", "<Plug>(copilot-previous)", { nowait = true })
vim.keymap.set("i", "<C-l>", "<Plug>(copilot-suggest)", { nowait = true })
```

Setting `copilot_assume_mapped = true` and binding `<C-j>`/`<C-k>`/`<C-l>` gives me explicit control over suggestion navigation.

## Authenticate

```vim
:Copilot setup
```

## Key takeaway

Copilot fits NvChad once I disable the default mappings and set my own insert-mode keys. Setup still ends with `:Copilot setup`.
