---
layout: post
title: 'Raster: a modal text editor written in Rust'
title_es: 'Raster: un editor de texto modal escrito en Rust'
date: '2026-11-14 12:00:00 -0300'
categories: rust
tags: [rust, raster, editor, lua, vim]
image: /images/raster-logo.png
excerpt: "I started Raster, my own modal text editor: written in Rust, configured with Lua, with Vim-style editing."
bilingual: true
comments: true
---

<div data-i18n="en" markdown="1">

I started **Raster**, my own text editor, written in Rust. It is modal, in the Vim style, with a terminal interface, and it opens by typing `ras`. It is early development and built in the open, so expect breaking changes until `v1.0`.

## What it has so far

- Normal, Insert and Command modes, with operators, motions, text objects and counts.
- Undo, redo and repeat.
- Default motions that are friendly to Dvorak (`h` `t` `n` `s`), and `j` `k` `l` work too.
- Configuration in Lua through a single `raster` API, loaded from `~/.config/raster/init.lua`.
- Themes (`raster-violet` by default) and syntax highlighting, on the `develop` branch.

## Configuration

```lua
raster.g.mapleader = " "
raster.opt.number = true
raster.opt.tabstop = 2
raster.keymap.set("n", "<leader>w", ":w<CR>", { desc = "Save file" })
raster.keymap.set("i", "jk", "<Esc>")
```

## Try it

```bash
git clone https://github.com/tinix/raster.git
cd raster
cargo run --release -- path/to/file
```

## What is next

Buffers, tabs and splits, file and text pickers, a floating terminal and `flow`, a built-in plugin manager.

The code is on GitHub under the MIT license: [github.com/tinix/raster](https://github.com/tinix/raster).

</div>
<div data-i18n="es" markdown="1">

Empecé **Raster**, mi propio editor de texto, escrito en Rust. Es modal, al estilo Vim, con interfaz de terminal, y se abre escribiendo `ras`. Está en desarrollo temprano y lo construyo en abierto, así que va a haber cambios que rompan cosas hasta la `v1.0`.

## Qué tiene hasta ahora

- Modos Normal, Insert y Command, con operadores, movimientos, objetos de texto y contadores.
- Deshacer, rehacer y repetir.
- Movimientos por defecto cómodos para Dvorak (`h` `t` `n` `s`), y `j` `k` `l` también funcionan.
- Configuración en Lua con una única API `raster`, desde `~/.config/raster/init.lua`.
- Temas (`raster-violet` por defecto) y resaltado de sintaxis, en la rama `develop`.

## Configuración

```lua
raster.g.mapleader = " "
raster.opt.number = true
raster.opt.tabstop = 2
raster.keymap.set("n", "<leader>w", ":w<CR>", { desc = "Save file" })
raster.keymap.set("i", "jk", "<Esc>")
```

## Probalo

```bash
git clone https://github.com/tinix/raster.git
cd raster
cargo run --release -- path/to/file
```

## Lo que viene

Buffers, pestañas y divisiones, buscadores de archivos y de texto, una terminal flotante y `flow`, un gestor de plugins integrado.

El código está en GitHub con licencia MIT: [github.com/tinix/raster](https://github.com/tinix/raster).

</div>
