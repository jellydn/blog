---
author: Dung Huynh
date: "09/06/2022 10:11 AM +0800"
hero_image: /static/til.jpeg
title: "#TIL 30 - Merge to videos from CLI with ffmpeg"
description: Concatenate multiple video files with ffmpeg concat demuxer and -c copy (no re-encode)
tag:
  - ffmpeg
  - cli
---

Today I learned how to merge videos without re-encoding them. When every input has compatible codecs, stream layouts, time bases, and other parameters, the concat demuxer copies packets straight into one output.

## Write the input list

Create `list.txt`:

```
file 'video1.mp4'
file 'video2.mp4'
```

## Run the concat

```sh
ffmpeg -f concat -safe 0 -i list.txt -c copy output.mp4
```

`-c copy` avoids re-encoding; it does not make incompatible inputs compatible. Re-encode or normalize incompatible inputs first.

## Key takeaway

The concat demuxer with `-c copy` is fast and lossless, but only for compatible inputs. Normalize anything that does not match before merging.
