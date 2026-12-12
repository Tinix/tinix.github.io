---
layout: post
title: 'Zyphor: back to my own programming language'
title_es: 'Zyphor: de vuelta con mi propio lenguaje'
date: '2026-12-08 12:00:00 -0300'
categories: zig
tags: [zig, zyphor, compilers, lexer, opensource]
image: /images/zyphor-wordmark.png
excerpt: "Zyphor is my experimental programming language, written in Zig. The REPL now turns what you type into tokens."
bilingual: true
comments: true
---

<div data-i18n="en" markdown="1">

**Zyphor** is an experimental programming language that I am writing in Zig. I made the first commit in March 2025, and after starting Raster I came back to it. The goal is to learn how a language works by building one from scratch, one piece at a time.

## What works today

The lexer is the first real piece. The REPL does not run code yet: it shows the tokens of each line.

```text
$ zig build run
Welcome to Zyphor Lang
> 12 + (3 * 4)
  int  '12'
  plus  '+'
  lparen  '('
  int  '3'
  star  '*'
  int  '4'
  rparen  ')'
> exit
```

This is the heart of the lexer:

```zig
pub fn next(self: *Lexer) Token {
    self.skipWhitespace();

    if (self.pos >= self.source.len) {
        return .{ .kind = .eof, .lexeme = "" };
    }

    const start = self.pos;
    const c = self.source[self.pos];
    self.pos += 1;

    if (std.ascii.isDigit(c)) {
        while (self.pos < self.source.len and std.ascii.isDigit(self.source[self.pos])) {
            self.pos += 1;
        }
        return .{ .kind = .int, .lexeme = self.source[start..self.pos] };
    }
    // ... operators and parentheses
}
```

## Where I would like to go

This is syntax I am exploring. **It does not run yet** and it may change:

```text
on gpio.pin(2).rise -> {
    let reading = sensor.read() |> round
    send(reading)
}
```

Next come the parser and the evaluator. Work depends on my free time, so it moves slowly.

The code is on GitHub under GPL-3.0: [github.com/tinix/zyphor](https://github.com/tinix/zyphor). The Zyphor name and logo are trademarks of Daniel Tinivella.

</div>
<div data-i18n="es" markdown="1">

**Zyphor** es un lenguaje de programación experimental que estoy escribiendo en Zig. Hice el primer commit en marzo de 2025 y, después de arrancar Raster, volví con él. La meta es aprender cómo funciona un lenguaje construyendo uno desde cero, pieza por pieza.

## Qué anda hoy

El lexer es la primera pieza real. El REPL todavía no ejecuta código: muestra los tokens de cada línea.

```text
$ zig build run
Welcome to Zyphor Lang
> 12 + (3 * 4)
  int  '12'
  plus  '+'
  lparen  '('
  int  '3'
  star  '*'
  int  '4'
  rparen  ')'
> exit
```

Este es el corazón del lexer:

```zig
pub fn next(self: *Lexer) Token {
    self.skipWhitespace();

    if (self.pos >= self.source.len) {
        return .{ .kind = .eof, .lexeme = "" };
    }

    const start = self.pos;
    const c = self.source[self.pos];
    self.pos += 1;

    if (std.ascii.isDigit(c)) {
        while (self.pos < self.source.len and std.ascii.isDigit(self.source[self.pos])) {
            self.pos += 1;
        }
        return .{ .kind = .int, .lexeme = self.source[start..self.pos] };
    }
    // ... operators and parentheses
}
```

## Hacia dónde quiero ir

Esta es una sintaxis que estoy explorando. **Todavía no se ejecuta** y puede cambiar:

```text
on gpio.pin(2).rise -> {
    let reading = sensor.read() |> round
    send(reading)
}
```

Lo que sigue es el parser y el evaluador. Avanza según mi tiempo libre, así que va despacio.

El código está en GitHub con licencia GPL-3.0: [github.com/tinix/zyphor](https://github.com/tinix/zyphor). El nombre y el logo de Zyphor son marcas de Daniel Tinivella.

</div>
