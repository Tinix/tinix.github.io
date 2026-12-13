---
layout: post
title: 'Zyphor has a website: this is its syntax'
date: '2026-12-13 14:00:00 -0300'
categories: zig
tags: [zyphor, zig, language-design, microcontrollers, opensource]
image: /images/zyphor-wordmark.png
excerpt: "A language for microcontrollers, scripts and servers, written in Zig. Modules, structs and the console: how Zyphor code will read."
comments: true
share_image: /images/zyphor-site.png
---

**Zyphor**, the programming language I am building, now has its own website: [zyphor-lang.org](https://zyphor-lang.org). This is a look at where it is going and how its code will read.

## What it is for

- **Microcontrollers**, scripts and different kinds of servers.
- Easy to write and fast to run.
- Careful, predictable memory management.
- Safety as a design goal.

It is written in [Zig](https://ziglang.org).

## Hello, World

```elixir
fn main() do
  print("Hello, World!")
end
```

## Modules

Modules use `do ... end` blocks, with `mod`, `pub` and `fn`. Only what is marked `pub` is visible from outside.

```elixir
mod User do
  pub fn greet(name) do
    print("Hello #{name}")
  end
end
```

## Structs

Data lives in a `struct`, and the functions that work on it live in the same module.

```elixir
mod User do
  struct name, age

  pub fn greet(user) do
    print("Hello #{user.name}, you are #{user.age}")
  end
end

fn main() do
  let user = User{name: "Ana", age: 30}
  User.greet(user)  # Hello Ana, you are 30
end
```

## The console

`zy console` will let you try code line by line:

```text
$ zy console
zy> User.greet("Tinix")
Hello Tinix
```

## Pattern matching and pipes

```elixir
match read_file("hosts") do
  {:ok, content} -> print(content)
  {:error, reason} -> print("failed: #{reason}")
end

"tinix" |> len()  # 5
```

## Where the project is

This is the syntax I am designing: **it does not run yet** and it may change. Today the REPL turns each line into tokens; the parser and the evaluator come next. The code is at [github.com/tinix/zyphor](https://github.com/tinix/zyphor).
