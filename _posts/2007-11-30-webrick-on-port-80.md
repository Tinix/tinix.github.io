---
layout: post
title: 'Configure WEBrick on port 80 in Ruby on Rails'
date: '2007-11-30 17:42:56 -0300'
categories: ruby
tags: [ruby, rails]
archive: true
comments: true
---

WEBrick is the default server in Ruby on Rails, and it listens on port 3000. A few minutes ago I was looking for the way to start it on port 80 instead, so I leave it here:

```bash
sudo ruby script/server -p 80
```

Ports below 1024 need root. On current Rails versions the command is `bin/rails server -p 3000`, usually behind a reverse proxy.
