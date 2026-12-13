---
layout: post
title: "Macros and protocols in Elixir"
title_es: "Macros y protocolos en Elixir"
date: '2026-02-15 12:00:00 -0300'
categories: elixir
tags: [elixir, macros, protocols, metaprogramming]
image: /images/elixir-logo.png
bilingual: true
retro: true
comments: true
---

<div data-i18n="en" markdown="1">

Two tools to extend the language: protocols choose an implementation by data type, macros rewrite code before it runs.

{% raw %}
```elixir
# A protocol: polymorphism decided by the data type
defprotocol Money do
  def cents(value)
end

defimpl Money, for: Integer do
  def cents(pesos), do: pesos * 100
end

defimpl Money, for: Float do
  def cents(pesos), do: round(pesos * 100)
end

IO.inspect(Enum.map([10, 10.5], &Money.cents/1))     # [1000, 1050]

# A macro receives code and returns code, at compile time
defmodule Unless do
  defmacro unless_nil(value, do: block) do
    quote do
      case unquote(value) do
        nil -> nil
        _ -> unquote(block)
      end
    end
  end
end

# A function generator: one clause per status, no runtime lookup
defmodule Status do
  for {code, name} <- [{200, :ok}, {404, :not_found}, {500, :error}] do
    def name(unquote(code)), do: unquote(name)
  end
end

IO.inspect(Status.name(404))                         # :not_found

defmodule Demo do
  require Unless

  def run(user) do
    Unless.unless_nil user do
      "hello " <> user
    end
  end
end

IO.inspect({Demo.run("ana"), Demo.run(nil)})         # {"hello ana", nil}

ast = quote do: 1 + 2 * 3
IO.puts(Macro.to_string(ast))                        # 1 + 2 * 3
IO.inspect(elem(ast, 0))                             # :+
```
{% endraw %}

- A **protocol** lets others add their own types without touching your code.
- Code is data: an expression is a three element tuple of operator, metadata and arguments.
- Generating clauses at compile time turns a lookup into pattern matching.
- The rule that separates levels: **do not write a macro when a function will do**. Macros are harder to read, debug and compose.

</div>
<div data-i18n="es" markdown="1">

Dos herramientas para extender el lenguaje: los protocolos eligen una implementación según el tipo de dato, las macros reescriben código antes de que corra.

{% raw %}
```elixir
# A protocol: polymorphism decided by the data type
defprotocol Money do
  def cents(value)
end

defimpl Money, for: Integer do
  def cents(pesos), do: pesos * 100
end

defimpl Money, for: Float do
  def cents(pesos), do: round(pesos * 100)
end

IO.inspect(Enum.map([10, 10.5], &Money.cents/1))     # [1000, 1050]

# A macro receives code and returns code, at compile time
defmodule Unless do
  defmacro unless_nil(value, do: block) do
    quote do
      case unquote(value) do
        nil -> nil
        _ -> unquote(block)
      end
    end
  end
end

# A function generator: one clause per status, no runtime lookup
defmodule Status do
  for {code, name} <- [{200, :ok}, {404, :not_found}, {500, :error}] do
    def name(unquote(code)), do: unquote(name)
  end
end

IO.inspect(Status.name(404))                         # :not_found

defmodule Demo do
  require Unless

  def run(user) do
    Unless.unless_nil user do
      "hello " <> user
    end
  end
end

IO.inspect({Demo.run("ana"), Demo.run(nil)})         # {"hello ana", nil}

ast = quote do: 1 + 2 * 3
IO.puts(Macro.to_string(ast))                        # 1 + 2 * 3
IO.inspect(elem(ast, 0))                             # :+
```
{% endraw %}

- Un **protocolo** deja que otros agreguen sus tipos sin tocar tu código.
- El código es dato: una expresión es una tupla de tres elementos con operador, metadatos y argumentos.
- Generar cláusulas en compilación convierte una búsqueda en pattern matching.
- La regla que separa niveles: **no escribas una macro si alcanza con una función**. Las macros son más difíciles de leer, depurar y componer.

</div>
