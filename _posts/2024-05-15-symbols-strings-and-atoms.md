---
layout: post
title: "Symbols, strings and atoms: what Ruby and the BEAM do with memory"
title_es: "Símbolos, strings y átomos: qué hacen Ruby y la BEAM con la memoria"
date: '2024-05-15 12:00:00 -0300'
categories: elixir
tags: [elixir, ruby, atoms, memory, security]
image: /images/elixir-ruby-logo.png
bilingual: true
retro: true
comments: true
---

<div data-i18n="en" markdown="1">

`:ok` and `"ok"` look alike. The difference is where they live, who frees them and what an attacker can do with them.

## Identity in Ruby

{% raw %}
```ruby
# Two symbols with the same name are the same object
puts :elixir.object_id == :elixir.object_id   # => true

# Two string literals with the same text are two objects
a = "elixir"
b = "elixir"
puts a.object_id == b.object_id               # => false
puts a == b                                   # => true (same content)
puts a.equal?(b)                              # => false (not the same object)
```
{% endraw %}

Two refinements that matter in production. Symbols created at runtime can be collected since Ruby 2.2, and unary minus deduplicates strings:

{% raw %}
```ruby
# Dynamic symbols can be garbage collected since Ruby 2.2
GC.start
before = Symbol.all_symbols.size
10_000.times { |i| "tmp_#{i}".to_sym }
GC.start
puts Symbol.all_symbols.size - before < 10_000   # => true

# Unary minus returns a deduplicated, frozen string
a = -["eli", "xir"].join
b = -["el", "ixir"].join
puts a.equal?(b)                                 # => true
puts a.frozen?                                   # => true
```
{% endraw %}

## The BEAM: atoms, binaries and no identity

The equivalent of a symbol is the **atom**: an index into a global table, so comparing two atoms is comparing two integers. Strings are binaries. There is no `object_id`, because immutable data needs no identity.

{% raw %}
```elixir
# An atom is a constant: its name is its value
IO.inspect(:elixir == :elixir)          # true
IO.inspect(is_atom(:elixir))            # true

# A string is a binary, compared by content
a = "elixir"
b = "eli" <> "xir"
IO.inspect(a === b)                     # true
IO.inspect(is_binary(a))                # true

# Booleans and nil are atoms too
IO.inspect(is_atom(true))               # true
IO.inspect(is_atom(nil))                # true

# The atom table has a limit
IO.inspect(:erlang.system_info(:atom_limit))   # 1048576
```
{% endraw %}

## Three traps that reach production

{% raw %}
```elixir
# 1. Atoms live in a global table and are never garbage collected
before = :erlang.system_info(:atom_count)
_ = String.to_atom("user_supplied_#{System.unique_integer([:positive])}")
IO.inspect(:erlang.system_info(:atom_count) > before)        # true

# 2. The same attack hides in deserialization.
#    This payload is a term that carries an atom the node has never seen.
payload = <<131, 119, 11, "zz_injected">>

result =
  try do
    :erlang.binary_to_term(payload, [:safe])
  rescue
    ArgumentError -> :rejected
  end

IO.inspect(result)                                           # :rejected

# 3. A sub-binary keeps the whole original binary alive
big = :binary.copy("x", 1_000_000)
<<slice::binary-size(100), _::binary>> = big
IO.inspect(:binary.referenced_byte_size(slice))              # 1000000
IO.inspect(:binary.referenced_byte_size(:binary.copy(slice)))  # 100
```
{% endraw %}

1. **Atoms are never collected.** When the table fills up (1,048,576 by default, `+t` changes it) the whole node dies. `String.to_atom/1` on user input is a denial of service.
2. **`binary_to_term/1` creates atoms too.** Use `[:safe]`, and remember it is not a sandbox: it can still build functions. For untrusted data use `Plug.Crypto.non_executable_binary_to_term/2`, or better, JSON.
3. **Sub-binaries pin memory.** Binaries over 64 bytes live off the process heap and are reference counted. Keeping 100 bytes of a 1 MB payload in a GenServer state keeps the whole megabyte. `:binary.copy/1` releases it.

| | Ruby | Elixir |
|---|---|---|
| Constant name | Symbol | Atom |
| Text | String, mutable | Binary, immutable |
| Identity | `equal?`, `object_id` | Does not exist |
| Collected | Strings and dynamic symbols | Binaries yes, atoms never |

</div>
<div data-i18n="es" markdown="1">

`:ok` y `"ok"` se parecen. La diferencia está en dónde viven, quién los libera y qué puede hacer un atacante con ellos.

## Identidad en Ruby

{% raw %}
```ruby
# Two symbols with the same name are the same object
puts :elixir.object_id == :elixir.object_id   # => true

# Two string literals with the same text are two objects
a = "elixir"
b = "elixir"
puts a.object_id == b.object_id               # => false
puts a == b                                   # => true (same content)
puts a.equal?(b)                              # => false (not the same object)
```
{% endraw %}

Dos detalles que pesan en producción. Los símbolos creados en tiempo de ejecución se pueden recolectar desde Ruby 2.2, y el menos unario deduplica strings:

{% raw %}
```ruby
# Dynamic symbols can be garbage collected since Ruby 2.2
GC.start
before = Symbol.all_symbols.size
10_000.times { |i| "tmp_#{i}".to_sym }
GC.start
puts Symbol.all_symbols.size - before < 10_000   # => true

# Unary minus returns a deduplicated, frozen string
a = -["eli", "xir"].join
b = -["el", "ixir"].join
puts a.equal?(b)                                 # => true
puts a.frozen?                                   # => true
```
{% endraw %}

## La BEAM: átomos, binarios y ninguna identidad

El equivalente del símbolo es el **átomo**: un índice en una tabla global, así que comparar dos átomos es comparar dos enteros. Los strings son binarios. No hay `object_id`, porque un dato inmutable no necesita identidad.

{% raw %}
```elixir
# An atom is a constant: its name is its value
IO.inspect(:elixir == :elixir)          # true
IO.inspect(is_atom(:elixir))            # true

# A string is a binary, compared by content
a = "elixir"
b = "eli" <> "xir"
IO.inspect(a === b)                     # true
IO.inspect(is_binary(a))                # true

# Booleans and nil are atoms too
IO.inspect(is_atom(true))               # true
IO.inspect(is_atom(nil))                # true

# The atom table has a limit
IO.inspect(:erlang.system_info(:atom_limit))   # 1048576
```
{% endraw %}

## Tres trampas que llegan a producción

{% raw %}
```elixir
# 1. Atoms live in a global table and are never garbage collected
before = :erlang.system_info(:atom_count)
_ = String.to_atom("user_supplied_#{System.unique_integer([:positive])}")
IO.inspect(:erlang.system_info(:atom_count) > before)        # true

# 2. The same attack hides in deserialization.
#    This payload is a term that carries an atom the node has never seen.
payload = <<131, 119, 11, "zz_injected">>

result =
  try do
    :erlang.binary_to_term(payload, [:safe])
  rescue
    ArgumentError -> :rejected
  end

IO.inspect(result)                                           # :rejected

# 3. A sub-binary keeps the whole original binary alive
big = :binary.copy("x", 1_000_000)
<<slice::binary-size(100), _::binary>> = big
IO.inspect(:binary.referenced_byte_size(slice))              # 1000000
IO.inspect(:binary.referenced_byte_size(:binary.copy(slice)))  # 100
```
{% endraw %}

1. **Los átomos no se recolectan nunca.** Cuando la tabla se llena (1.048.576 por defecto, se cambia con `+t`) se muere el nodo entero. `String.to_atom/1` sobre lo que manda el usuario es una denegación de servicio.
2. **`binary_to_term/1` también crea átomos.** Usá `[:safe]`, y acordate de que no es un sandbox: igual puede construir funciones. Para datos no confiables, `Plug.Crypto.non_executable_binary_to_term/2`, o mejor, JSON.
3. **Los sub-binarios retienen memoria.** Los binarios de más de 64 bytes viven fuera del heap del proceso y se cuentan por referencia. Guardar 100 bytes de un payload de 1 MB en el estado de un GenServer retiene el mega entero. `:binary.copy/1` lo libera.

| | Ruby | Elixir |
|---|---|---|
| Nombre constante | Símbolo | Átomo |
| Texto | String, mutable | Binario, inmutable |
| Identidad | `equal?`, `object_id` | No existe |
| Se recolecta | Strings y símbolos dinámicos | Binarios sí, átomos nunca |

</div>
