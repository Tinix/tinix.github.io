---
layout: post
title: "Pattern matching in Elixir and Ruby: from basics to binary protocols"
title_es: "Pattern matching en Elixir y Ruby: de lo básico a protocolos binarios"
date: '2025-05-15 12:00:00 -0300'
categories: elixir
tags: [elixir, ruby, patternmatching, binaries]
image: /images/ruby-elixir.png
bilingual: true
retro: true
comments: true
---

<div data-i18n="en" markdown="1">

Pattern matching compares the **shape** of a value and takes it apart in the same step. It comes to Elixir from Erlang, which took it from Prolog.

## Elixir: the basics

{% raw %}
```elixir
# "=" is not assignment: it is a match
{:ok, value} = {:ok, 42}
IO.inspect(value)                       # 42

# Lists: head and tail
[head | tail] = [1, 2, 3]
IO.inspect({head, tail})                # {1, [2, 3]}

# The pin operator matches against the current value
expected = 200
case 200 do
  ^expected -> IO.puts("ok")            # ok
  _ -> IO.puts("other")
end

# Function clauses with patterns and guards
defmodule Greeter do
  def greet(%{name: name, lang: "es"}), do: "Hola, #{name}"
  def greet(%{name: name}), do: "Hello, #{name}"

  def sign(n) when n > 0, do: :positive
  def sign(0), do: :zero
  def sign(_), do: :negative
end

IO.puts(Greeter.greet(%{name: "Daniel", lang: "es"}))   # Hola, Daniel
IO.inspect(Greeter.sign(-3))                            # :negative
```
{% endraw %}

## Where it shines: binary protocols and its two traps

{% raw %}
```elixir
# Parse a length-prefixed frame: version(4 bits), type(4 bits), length(16), payload
defmodule Frame do
  defguard is_supported(version) when version in [1, 2]

  def parse(<<version::4, type::4, length::16, payload::binary-size(length), rest::binary>>)
      when is_supported(version) do
    {:ok, %{type: type, payload: payload}, rest}
  end

  def parse(<<version::4, _::bitstring>>) when not is_supported(version),
    do: {:error, :bad_version}

  def parse(buffer) when is_binary(buffer), do: {:more, buffer}
end

IO.inspect(Frame.parse(<<1::4, 7::4, 5::16, "hello", "next">>))
# {:ok, %{payload: "hello", type: 7}, "next"}
IO.inspect(Frame.parse(<<1::4, 7::4, 5::16, "he">>) |> elem(0))   # :more
IO.inspect(Frame.parse(<<9::4, 0::4>>))                           # {:error, :bad_version}

# Trap 1: a map pattern is partial, and %{} matches ANY map
IO.inspect(match?(%{}, %{a: 1}))                                  # true

# Trap 2: an error inside a guard does not raise, the clause just fails
defmodule Guarded do
  def first?(t) when elem(t, 0) == :ok, do: true
  def first?(_), do: false
end

IO.inspect(Guarded.first?("not a tuple"))                         # false
```
{% endraw %}

The `Frame` module reads a protocol bit by bit with no index arithmetic. The compiler can also reuse the match context while walking a binary instead of creating new sub-binaries; compile with `ERL_COMPILER_OPTIONS=bin_opt_info` to see where it does.

Clause order matters: the first clause that matches wins.

## Ruby

`case/in` arrived in 2.7 and is stable since 3.0.

{% raw %}
```ruby
# case/in: pattern matching in Ruby (stable since 3.0)
response = { status: 200, body: { user: "Daniel" } }

case response
in { status: 200, body: { user: String => name } }
  puts "Hello, #{name}"                 # Hello, Daniel
in { status: 404 }
  puts "not found"
end

# Arrays
case [1, 2, 3]
in [head, *tail]
  p [head, tail]                        # [1, [2, 3]]
end

# Pin and guard
expected = 200
case 200
in ^expected then puts "ok"             # ok
end

case -3
in Integer => n if n > 0 then puts "positive"
in 0 then puts "zero"
else puts "negative"                    # negative
end

# Rightward assignment
{ name: "Daniel", city: "Cordoba" } => { city: }
puts city                               # Cordoba
```
{% endraw %}

Any class can join in by implementing `deconstruct` and `deconstruct_keys`:

{% raw %}
```ruby
# Any object can take part in pattern matching
class Money
  attr_reader :amount, :currency

  def initialize(amount, currency) = (@amount, @currency = amount, currency)

  def deconstruct_keys(keys) = { amount:, currency: }
  def deconstruct = [amount, currency]
end

case Money.new(1500, :ars)
in { currency: :ars, amount: Integer => n } if n > 1000
  puts "big ARS payment: #{n}"           # big ARS payment: 1500
in [_, :usd]
  puts "USD payment"
end
```
{% endraw %}

## The design difference

In Ruby it is a tool inside `case/in`. In Elixir it is the way the program is shaped: function clauses, `with`, `receive` and supervision all assume that what does not match should fail loudly.

</div>
<div data-i18n="es" markdown="1">

El pattern matching compara la **forma** de un valor y lo desarma en el mismo paso. A Elixir le llega de Erlang, que lo tomó de Prolog.

## Elixir: lo básico

{% raw %}
```elixir
# "=" is not assignment: it is a match
{:ok, value} = {:ok, 42}
IO.inspect(value)                       # 42

# Lists: head and tail
[head | tail] = [1, 2, 3]
IO.inspect({head, tail})                # {1, [2, 3]}

# The pin operator matches against the current value
expected = 200
case 200 do
  ^expected -> IO.puts("ok")            # ok
  _ -> IO.puts("other")
end

# Function clauses with patterns and guards
defmodule Greeter do
  def greet(%{name: name, lang: "es"}), do: "Hola, #{name}"
  def greet(%{name: name}), do: "Hello, #{name}"

  def sign(n) when n > 0, do: :positive
  def sign(0), do: :zero
  def sign(_), do: :negative
end

IO.puts(Greeter.greet(%{name: "Daniel", lang: "es"}))   # Hola, Daniel
IO.inspect(Greeter.sign(-3))                            # :negative
```
{% endraw %}

## Donde brilla: protocolos binarios, y sus dos trampas

{% raw %}
```elixir
# Parse a length-prefixed frame: version(4 bits), type(4 bits), length(16), payload
defmodule Frame do
  defguard is_supported(version) when version in [1, 2]

  def parse(<<version::4, type::4, length::16, payload::binary-size(length), rest::binary>>)
      when is_supported(version) do
    {:ok, %{type: type, payload: payload}, rest}
  end

  def parse(<<version::4, _::bitstring>>) when not is_supported(version),
    do: {:error, :bad_version}

  def parse(buffer) when is_binary(buffer), do: {:more, buffer}
end

IO.inspect(Frame.parse(<<1::4, 7::4, 5::16, "hello", "next">>))
# {:ok, %{payload: "hello", type: 7}, "next"}
IO.inspect(Frame.parse(<<1::4, 7::4, 5::16, "he">>) |> elem(0))   # :more
IO.inspect(Frame.parse(<<9::4, 0::4>>))                           # {:error, :bad_version}

# Trap 1: a map pattern is partial, and %{} matches ANY map
IO.inspect(match?(%{}, %{a: 1}))                                  # true

# Trap 2: an error inside a guard does not raise, the clause just fails
defmodule Guarded do
  def first?(t) when elem(t, 0) == :ok, do: true
  def first?(_), do: false
end

IO.inspect(Guarded.first?("not a tuple"))                         # false
```
{% endraw %}

El módulo `Frame` lee un protocolo bit a bit sin hacer cuentas de índices. Además el compilador puede reutilizar el contexto de matching mientras recorre un binario, en vez de crear sub-binarios nuevos; compilá con `ERL_COMPILER_OPTIONS=bin_opt_info` para ver dónde lo hace.

El orden de las cláusulas importa: gana la primera que coincide.

## Ruby

`case/in` llegó en la 2.7 y es estable desde la 3.0.

{% raw %}
```ruby
# case/in: pattern matching in Ruby (stable since 3.0)
response = { status: 200, body: { user: "Daniel" } }

case response
in { status: 200, body: { user: String => name } }
  puts "Hello, #{name}"                 # Hello, Daniel
in { status: 404 }
  puts "not found"
end

# Arrays
case [1, 2, 3]
in [head, *tail]
  p [head, tail]                        # [1, [2, 3]]
end

# Pin and guard
expected = 200
case 200
in ^expected then puts "ok"             # ok
end

case -3
in Integer => n if n > 0 then puts "positive"
in 0 then puts "zero"
else puts "negative"                    # negative
end

# Rightward assignment
{ name: "Daniel", city: "Cordoba" } => { city: }
puts city                               # Cordoba
```
{% endraw %}

Cualquier clase puede participar implementando `deconstruct` y `deconstruct_keys`:

{% raw %}
```ruby
# Any object can take part in pattern matching
class Money
  attr_reader :amount, :currency

  def initialize(amount, currency) = (@amount, @currency = amount, currency)

  def deconstruct_keys(keys) = { amount:, currency: }
  def deconstruct = [amount, currency]
end

case Money.new(1500, :ars)
in { currency: :ars, amount: Integer => n } if n > 1000
  puts "big ARS payment: #{n}"           # big ARS payment: 1500
in [_, :usd]
  puts "USD payment"
end
```
{% endraw %}

## La diferencia de diseño

En Ruby es una herramienta dentro de `case/in`. En Elixir es la forma del programa: las cláusulas, `with`, `receive` y la supervisión dan por hecho que lo que no coincide tiene que fallar a la vista.

</div>
