---
author: Dung Huynh
date: "09/01/2021 11:31 PM +0800"
hero_image: /static/til.jpeg
title: "#TIL 14 - 4 simple steps for backup/restore WordPress website"
description: Migrate a WordPress site with UpdraftPlus backup to Google Drive and EasyEngine restore
tag:
  - wordpress
  - backup
  - restore
  - migrate
---

Today I learned how to move a WordPress site to a new server with UpdraftPlus and EasyEngine. I back up on the old host, then restore each component on a fresh install.

## The four steps

1. **Backup** with UpdraftPlus plugin to Google Drive
2. **Create new server** (e.g., Linode with $100 credit)
3. **Install WordPress** with EasyEngine:
   ```sh
   ee site create yourwebsite.com --type=wp --ssl=le
   ```
4. **Install UpdraftPlus** on new site, connect Google Drive, then restore

## Why separate archives help

Manual `mysqldump` and `rsync` can copy the same data, but I must select and restore each component myself. UpdraftPlus creates separate backup archives for the database, themes, plugins, uploads, and other files, and may split large components into multiple archives. Store them on Google Drive, connect the same Drive account on the new host, and restore each component in place.

## Key takeaway

UpdraftPlus splits the site into components, so I restore each one in place on the new host. EasyEngine handles the fresh WordPress install.
