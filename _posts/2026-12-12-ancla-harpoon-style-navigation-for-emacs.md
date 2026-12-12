---
layout: post
title: 'Ancla: pin your files and jump to them in Emacs'
date: '2026-12-12 13:00:00 -0300'
categories: emacs
tags: [emacs, elisp, harpoon, doomemacs, opensource]
image: /images/ancla.png
bilingual: true
comments: true
excerpt: "A small Emacs package to pin the files you are working on, per project, and jump to each one with a single key."
---
<div data-i18n="en" markdown="1">

*Ancla* means "anchor" in Spanish. It is a small Emacs package: you anchor the three or four files you are really working on, then jump between them with a single key, without fuzzy-finding or digging through the buffer list.

It follows the idea of [Harpoon](https://github.com/ThePrimeagen/harpoon), the Neovim plugin by ThePrimeagen.

## What it does

- Keeps a separate list of pins for each project, using the built-in `project.el`.
- Saves the pins to disk, so they survive restarts.
- Remembers the cursor position of each pin.
- Lets you reorder or delete pins by editing a plain buffer, then `C-c C-c` to save.
- Has no external dependencies. It needs Emacs 28.1 or later and works well with Evil.

## Keys

With the command map bound to `SPC a`:

| Key | What it does |
|---|---|
| `SPC a a` | Pin the current file |
| `SPC a 1`…`9` | Jump to that slot |
| `SPC a m` | Open the editable menu |
| `SPC a n` / `SPC a p` | Next / previous pin |
| `SPC a d` | Unpin the current file |
| `SPC a c` | Remove all pins of the project |

## Install

</div>
<div data-i18n="es" markdown="1">

*Ancla* es un paquete chico para Emacs: anclás los tres o cuatro archivos con los que de verdad estás trabajando y saltás entre ellos con una sola tecla, sin búsqueda difusa ni revolver la lista de buffers.

Sigue la idea de [Harpoon](https://github.com/ThePrimeagen/harpoon), el plugin de Neovim de ThePrimeagen.

## Qué hace

- Guarda una lista de anclas por proyecto, con `project.el`, que ya viene en Emacs.
- Las guarda en disco, así que sobreviven a los reinicios.
- Recuerda la posición del cursor en cada archivo anclado.
- Podés reordenar o borrar anclas editando un buffer común y guardar con `C-c C-c`.
- No tiene dependencias externas. Necesita Emacs 28.1 o superior y anda bien con Evil.

## Teclas

Con el mapa de comandos en `SPC a`:

| Tecla | Qué hace |
|---|---|
| `SPC a a` | Anclar el archivo actual |
| `SPC a 1`…`9` | Saltar a esa posición |
| `SPC a m` | Abrir el menú editable |
| `SPC a n` / `SPC a p` | Ancla siguiente / anterior |
| `SPC a d` | Desanclar el archivo actual |
| `SPC a c` | Borrar todas las anclas del proyecto |

## Instalación

</div>

<div data-i18n="en" markdown="1">

With `use-package` and `:vc` (Emacs 30+):

</div>
<div data-i18n="es" markdown="1">

Con `use-package` y `:vc` (Emacs 30+):

</div>

```elisp
(use-package ancla
  :vc (:url "https://github.com/tinix/ancla" :rev :newest)
  :after evil
  :demand t
  :config
  (evil-set-leader 'normal (kbd "SPC"))
  (evil-define-key 'normal 'global (kbd "<leader>a") 'ancla-command-map))
```

<div data-i18n="en" markdown="1">

Without Evil, bind the map to any prefix:

</div>
<div data-i18n="es" markdown="1">

Sin Evil, asigná el mapa al prefijo que quieras:

</div>

```elisp
(keymap-global-set "C-c a" 'ancla-command-map)
```

<div data-i18n="en" markdown="1">

## Repository

The code is on GitHub, under GPL-3.0-or-later: [github.com/tinix/ancla](https://github.com/tinix/ancla). Try it and tell me what you would change.

</div>
<div data-i18n="es" markdown="1">

## Repositorio

El código está en GitHub, con licencia GPL-3.0 o posterior: [github.com/tinix/ancla](https://github.com/tinix/ancla). Probalo y contame qué cambiarías.

</div>
