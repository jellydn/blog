---
author: Dung Huynh
date: "03/28/2021 10:36 PM +0800"
hero_image: /static/til.jpeg
title: "#TIL 12 - Fix the SSH issue with droplet on Digital Ocean"
description: Recover DigitalOcean SSH access by installing a new public key from the console
tag:
  - ssh
  - digital ocean
---

Today I learned how to fix "Permission denied (publickey)" on a DigitalOcean droplet by installing a new public key from the recovery console. Fresh droplets use key-only SSH to prevent remote password attacks.

## Install a replacement key

If you lose your private key, use DigitalOcean's browser console to add a replacement key without exposing root password login over SSH. Open the droplet's recovery console, then install your replacement public key:

```sh
mkdir -p ~/.ssh
chmod 700 ~/.ssh
echo "ssh-ed25519 YOUR_PUBLIC_KEY" >> ~/.ssh/authorized_keys
chmod 600 ~/.ssh/authorized_keys
```

## Keep password login off

Keep password authentication disabled and prohibit root password login in `/etc/ssh/sshd_config`:

```sh
PermitRootLogin prohibit-password
PasswordAuthentication no
```

## Validate and test

Validate the configuration before restarting SSH, then test the new key in a second terminal before closing the console:

```sh
sudo sshd -t
sudo service ssh restart
```

## Key takeaway

A recovery-console key restores access without enabling root password login, but test the new key in a second terminal before closing the console.
