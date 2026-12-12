---
layout: post
title: 'How do you stop a frozen application?'
date: '2007-02-23 13:45:58 -0300'
categories: linux
tags: [linux, shell]
archive: true
comments: true
---

When an application does not respond, sometimes the only remedy is to kill it. There are graphical tools such as `xkill`, and command line ones such as `kill`.

First list the active processes and find the PID of the blocked application:

```bash
ps aux
```

Then kill it. The `-9` option sends the `SIGKILL` signal:

```bash
kill -9 PID
```

To see all the signals you can send, run `kill -l`.

In special cases `fuser` is useful to find and stop a process. For example, `fuser -v /dev/cdrom` shows which process is using the drive, and `fuser -k /dev/cdrom` kills it and releases the resource.

See you, Tinix
