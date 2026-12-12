---
layout: post
title: 'Rails and Rake'
date: '2015-02-17 13:29:05 -0300'
categories: ruby
tags: [ruby, rails, rake]
archive: true
comments: true
---

Rake is a utility similar to `make` in Unix: you can say it is the make of Ruby. Rails defines a number of tasks to help you. These are the ones I use most:

| Task | What it does |
|---|---|
| `rake db:migrate` | Run the migrations in `db/migrate` (`VERSION=x` for a target) |
| `rake db:schema:load` | Load `db/schema.rb` into the database |
| `rake db:schema:dump` | Create a portable `db/schema.rb` |
| `rake db:fixtures:load` | Load fixtures (`FIXTURES=x,y` for some) |
| `rake db:test:prepare` | Prepare the test database |
| `rake test` | Run all unit and functional tests |
| `rake stats` | Code statistics for the application |
| `rake log:clear` | Truncate the log files |
| `rake tmp:clear` | Clear sessions, cache and sockets in `tmp/` |

Since Rails 5 you can run them with `bin/rails` too.
