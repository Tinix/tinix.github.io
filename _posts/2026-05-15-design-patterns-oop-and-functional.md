---
layout: post
title: "Design patterns: object oriented and functional"
title_es: "Patrones de diseño: orientado a objetos y funcional"
date: '2026-05-15 12:00:00 -0300'
categories: programming
tags: [elixir, ruby, designpatterns, oop, functional]
image: /images/elixir-ruby-logo.png
bilingual: true
retro: true
comments: true
---

<div data-i18n="en" markdown="1">

A design pattern is a named solution to a recurring tension, with a cost. The classic catalogue is *Design Patterns* (1994), by Gamma, Helm, Johnson and Vlissides: 23 patterns in three families. Its two principles still hold: program to an interface, and favor composition over inheritance.

Peter Norvig showed in 1996 that 16 of the 23 become simpler or disappear in dynamic languages like Lisp or Dylan. A pattern often points at something the language does not give you directly.

## Creational (5)

| Pattern | What it solves | In functional style (Elixir) |
|---|---|---|
| Singleton | One single instance | A module, or a named process |
| Factory Method | Let subclasses decide what to create | A function with several clauses |
| Abstract Factory | Create families of related objects | Pass the module to use as an argument |
| Builder | Build a complex object step by step | A pipeline over a struct |
| Prototype | Create by cloning | Immutable data: update a copy |

## Structural (7)

| Pattern | What it solves | In functional style (Elixir) |
|---|---|---|
| Adapter | Make two interfaces fit | A function that transforms the data |
| Bridge | Separate abstraction and implementation | Behaviours and callbacks |
| Composite | Treat one and many the same way | Recursion over trees |
| Decorator | Add behaviour by wrapping | Function composition |
| Facade | A simple door to a complex system | A module with a public API (a context) |
| Flyweight | Share data to save memory | Atoms and shared immutable data |
| Proxy | Control access to an object | A process or function in front |

## Behavioral (11)

| Pattern | What it solves | In functional style (Elixir) |
|---|---|---|
| Chain of Responsibility | Pass a request along handlers | `with`, or Plug pipelines |
| Command | An action as an object | A function, or a message |
| Interpreter | Evaluate a small language | Pattern matching over a syntax tree |
| Iterator | Walk through a collection | `Enum` and `Stream` |
| Mediator | Centralise communication | A GenServer or PubSub |
| Memento | Save and restore state | Keep the previous value |
| Observer | Notify changes to subscribers | Messages, Registry, Phoenix.PubSub |
| State | Behaviour changes with state | Function clauses, `:gen_statem` |
| Strategy | Swap algorithms | Pass a function |
| Template Method | A skeleton with steps to fill in | A higher-order function or a behaviour |
| Visitor | Add operations without changing classes | A new function with pattern matching |

## In object oriented programming

The unit is the object, state and behaviour together. Patterns decide who knows whom. Four in Ruby:

{% raw %}
```ruby
# Strategy: an object that encapsulates the algorithm
class Invoice
  def initialize(total, tax) = (@total, @tax = total, tax)
  def final = @tax.apply(@total)
end

class Vat
  def apply(amount) = amount * 121 / 100
end

puts Invoice.new(100, Vat.new).final    # 121

# Decorator: wrap an object to add behaviour
class Text
  def initialize(value) = @value = value
  def render = @value
end

class Bold
  def initialize(inner) = @inner = inner
  def render = "<b>#{@inner.render}</b>"
end

puts Bold.new(Text.new("hi")).render    # <b>hi</b>

# Observer: the subject notifies its subscribers
class Subject
  def initialize = @subscribers = []
  def subscribe(&block) = @subscribers << block
  def publish(event) = @subscribers.each { |s| s.call(event) }
end

news = Subject.new
news.subscribe { |e| puts "got #{e}" }
news.publish("deploy")                  # got deploy

# State: the object changes behaviour with its state
class Locked
  def push = [self, "it is locked"]
  def coin = [Unlocked.new, "unlocked"]
end

class Unlocked
  def push = [Locked.new, "you pass"]
  def coin = [self, "already unlocked"]
end

state = Locked.new
state, message = state.coin
puts message                            # unlocked
state, message = state.push
puts message                            # you pass
```
{% endraw %}

## In functional programming

Data is immutable and functions are values. The same four in plain Elixir:

{% raw %}
```elixir
# Strategy: just pass a function
vat = fn amount -> div(amount * 121, 100) end
final = fn total, tax -> tax.(total) end
IO.inspect(final.(100, vat))            # 121

# Decorator: compose functions with the pipe
bold = fn text -> "<b>#{text}</b>" end
"hi" |> bold.() |> IO.puts()            # <b>hi</b>

# Observer: processes and messages
subscriber =
  spawn(fn ->
    receive do
      {:event, event, from} ->
        IO.puts("got #{event}")         # got deploy
        send(from, :done)
    end
  end)

Enum.each([subscriber], &send(&1, {:event, "deploy", self()}))

receive do
  :done -> :ok
end

# State: data plus function clauses
defmodule Turnstile do
  def next(:locked, :coin), do: {:unlocked, "unlocked"}
  def next(:locked, :push), do: {:locked, "it is locked"}
  def next(:unlocked, :push), do: {:locked, "you pass"}
  def next(:unlocked, :coin), do: {:unlocked, "already unlocked"}
end

{state, message} = Turnstile.next(:locked, :coin)
IO.puts(message)                        # unlocked
{_state, message} = Turnstile.next(state, :push)
IO.puts(message)                        # you pass
```
{% endraw %}

## The production version, with OTP

`spawn` and anonymous functions show the idea. In a real system you use a behaviour as the contract, `Registry` for subscriptions and `:gen_statem` for state machines:

{% raw %}
```elixir
# Strategy with a contract the compiler can check
defmodule Tax do
  @callback apply(non_neg_integer()) :: non_neg_integer()
end

defmodule Vat do
  @behaviour Tax
  @impl Tax
  def apply(amount), do: div(amount * 121, 100)
end

defmodule Invoice do
  def final(total, tax) when is_atom(tax), do: tax.apply(total)
end

IO.inspect(Invoice.final(100, Vat))                 # 121

# Observer with Registry: dead subscribers are removed automatically
{:ok, _} = Registry.start_link(keys: :duplicate, name: Bus)

publish = fn topic, event ->
  Registry.dispatch(Bus, topic, fn entries ->
    for {pid, _} <- entries, do: send(pid, {topic, event})
  end)
end

{:ok, _} = Registry.register(Bus, :deploys, nil)
publish.(:deploys, "v2")

receive do
  {:deploys, version} -> IO.puts("got #{version}")  # got v2
end

# State with :gen_statem
defmodule Turnstile do
  @behaviour :gen_statem

  def start_link, do: :gen_statem.start_link(__MODULE__, :ok, [])
  def coin(pid), do: :gen_statem.call(pid, :coin)
  def push(pid), do: :gen_statem.call(pid, :push)

  @impl true
  def callback_mode, do: :state_functions
  @impl true
  def init(:ok), do: {:ok, :locked, 0}

  def locked({:call, from}, :coin, n), do: {:next_state, :unlocked, n + 1, {:reply, from, :unlocked}}
  def locked({:call, from}, :push, n), do: {:keep_state, n, {:reply, from, :blocked}}

  def unlocked({:call, from}, :push, n), do: {:next_state, :locked, n, {:reply, from, :passed}}
  def unlocked({:call, from}, :coin, n), do: {:keep_state, n, {:reply, from, :already}}
end

{:ok, pid} = Turnstile.start_link()
IO.inspect([Turnstile.push(pid), Turnstile.coin(pid), Turnstile.push(pid)])
# [:blocked, :unlocked, :passed]
```
{% endraw %}

## When not to use them

- A `Singleton` as a global process serialises every caller through one mailbox. If it is only code, use a module.
- A process is not an object. Spawn one for concurrency, shared state or fault isolation, not to organise code.
- A Strategy with a single implementation is indirection with no benefit. Wait for the second case.

</div>
<div data-i18n="es" markdown="1">

Un patrón de diseño es una solución con nombre para una tensión que se repite, y tiene un costo. El catálogo clásico es *Design Patterns* (1994), de Gamma, Helm, Johnson y Vlissides: 23 patrones en tres familias. Sus dos principios siguen vigentes: programar contra una interfaz, y preferir composición antes que herencia.

Peter Norvig mostró en 1996 que 16 de los 23 se vuelven más simples o desaparecen en lenguajes dinámicos como Lisp o Dylan. Muchas veces un patrón señala algo que el lenguaje no te da directamente.

## Creacionales (5)

| Patrón | Qué resuelve | En funcional (Elixir) |
|---|---|---|
| Singleton | Una única instancia | Un módulo, o un proceso con nombre |
| Factory Method | Las subclases deciden qué crear | Una función con varias cláusulas |
| Abstract Factory | Crear familias de objetos relacionados | Pasar el módulo a usar como argumento |
| Builder | Armar un objeto complejo paso a paso | Un pipeline sobre un struct |
| Prototype | Crear clonando | Datos inmutables: actualizar una copia |

## Estructurales (7)

| Patrón | Qué resuelve | En funcional (Elixir) |
|---|---|---|
| Adapter | Hacer encajar dos interfaces | Una función que transforma los datos |
| Bridge | Separar abstracción e implementación | Behaviours y callbacks |
| Composite | Tratar igual a uno y a muchos | Recursión sobre árboles |
| Decorator | Agregar comportamiento envolviendo | Composición de funciones |
| Facade | Una puerta simple a un sistema complejo | Un módulo con API pública (un contexto) |
| Flyweight | Compartir datos para ahorrar memoria | Átomos y datos inmutables compartidos |
| Proxy | Controlar el acceso a un objeto | Un proceso o una función delante |

## De comportamiento (11)

| Patrón | Qué resuelve | En funcional (Elixir) |
|---|---|---|
| Chain of Responsibility | Pasar un pedido por varios manejadores | `with`, o pipelines de Plug |
| Command | Una acción como objeto | Una función, o un mensaje |
| Interpreter | Evaluar un lenguaje pequeño | Pattern matching sobre un árbol |
| Iterator | Recorrer una colección | `Enum` y `Stream` |
| Mediator | Centralizar la comunicación | Un GenServer o PubSub |
| Memento | Guardar y restaurar estado | Guardar el valor anterior |
| Observer | Avisar cambios a suscriptores | Mensajes, Registry, Phoenix.PubSub |
| State | El comportamiento cambia con el estado | Cláusulas de funciones, `:gen_statem` |
| Strategy | Intercambiar algoritmos | Pasar una función |
| Template Method | Un esqueleto con pasos a completar | Función de orden superior o behaviour |
| Visitor | Agregar operaciones sin tocar las clases | Una función nueva con pattern matching |

## En programación orientada a objetos

La unidad es el objeto, estado y comportamiento juntos. Los patrones deciden quién conoce a quién. Cuatro en Ruby:

{% raw %}
```ruby
# Strategy: an object that encapsulates the algorithm
class Invoice
  def initialize(total, tax) = (@total, @tax = total, tax)
  def final = @tax.apply(@total)
end

class Vat
  def apply(amount) = amount * 121 / 100
end

puts Invoice.new(100, Vat.new).final    # 121

# Decorator: wrap an object to add behaviour
class Text
  def initialize(value) = @value = value
  def render = @value
end

class Bold
  def initialize(inner) = @inner = inner
  def render = "<b>#{@inner.render}</b>"
end

puts Bold.new(Text.new("hi")).render    # <b>hi</b>

# Observer: the subject notifies its subscribers
class Subject
  def initialize = @subscribers = []
  def subscribe(&block) = @subscribers << block
  def publish(event) = @subscribers.each { |s| s.call(event) }
end

news = Subject.new
news.subscribe { |e| puts "got #{e}" }
news.publish("deploy")                  # got deploy

# State: the object changes behaviour with its state
class Locked
  def push = [self, "it is locked"]
  def coin = [Unlocked.new, "unlocked"]
end

class Unlocked
  def push = [Locked.new, "you pass"]
  def coin = [self, "already unlocked"]
end

state = Locked.new
state, message = state.coin
puts message                            # unlocked
state, message = state.push
puts message                            # you pass
```
{% endraw %}

## En programación funcional

Los datos son inmutables y las funciones son valores. Los mismos cuatro en Elixir puro:

{% raw %}
```elixir
# Strategy: just pass a function
vat = fn amount -> div(amount * 121, 100) end
final = fn total, tax -> tax.(total) end
IO.inspect(final.(100, vat))            # 121

# Decorator: compose functions with the pipe
bold = fn text -> "<b>#{text}</b>" end
"hi" |> bold.() |> IO.puts()            # <b>hi</b>

# Observer: processes and messages
subscriber =
  spawn(fn ->
    receive do
      {:event, event, from} ->
        IO.puts("got #{event}")         # got deploy
        send(from, :done)
    end
  end)

Enum.each([subscriber], &send(&1, {:event, "deploy", self()}))

receive do
  :done -> :ok
end

# State: data plus function clauses
defmodule Turnstile do
  def next(:locked, :coin), do: {:unlocked, "unlocked"}
  def next(:locked, :push), do: {:locked, "it is locked"}
  def next(:unlocked, :push), do: {:locked, "you pass"}
  def next(:unlocked, :coin), do: {:unlocked, "already unlocked"}
end

{state, message} = Turnstile.next(:locked, :coin)
IO.puts(message)                        # unlocked
{_state, message} = Turnstile.next(state, :push)
IO.puts(message)                        # you pass
```
{% endraw %}

## La versión de producción, con OTP

`spawn` y las funciones anónimas muestran la idea. En un sistema real usás un behaviour como contrato, `Registry` para las suscripciones y `:gen_statem` para las máquinas de estado:

{% raw %}
```elixir
# Strategy with a contract the compiler can check
defmodule Tax do
  @callback apply(non_neg_integer()) :: non_neg_integer()
end

defmodule Vat do
  @behaviour Tax
  @impl Tax
  def apply(amount), do: div(amount * 121, 100)
end

defmodule Invoice do
  def final(total, tax) when is_atom(tax), do: tax.apply(total)
end

IO.inspect(Invoice.final(100, Vat))                 # 121

# Observer with Registry: dead subscribers are removed automatically
{:ok, _} = Registry.start_link(keys: :duplicate, name: Bus)

publish = fn topic, event ->
  Registry.dispatch(Bus, topic, fn entries ->
    for {pid, _} <- entries, do: send(pid, {topic, event})
  end)
end

{:ok, _} = Registry.register(Bus, :deploys, nil)
publish.(:deploys, "v2")

receive do
  {:deploys, version} -> IO.puts("got #{version}")  # got v2
end

# State with :gen_statem
defmodule Turnstile do
  @behaviour :gen_statem

  def start_link, do: :gen_statem.start_link(__MODULE__, :ok, [])
  def coin(pid), do: :gen_statem.call(pid, :coin)
  def push(pid), do: :gen_statem.call(pid, :push)

  @impl true
  def callback_mode, do: :state_functions
  @impl true
  def init(:ok), do: {:ok, :locked, 0}

  def locked({:call, from}, :coin, n), do: {:next_state, :unlocked, n + 1, {:reply, from, :unlocked}}
  def locked({:call, from}, :push, n), do: {:keep_state, n, {:reply, from, :blocked}}

  def unlocked({:call, from}, :push, n), do: {:next_state, :locked, n, {:reply, from, :passed}}
  def unlocked({:call, from}, :coin, n), do: {:keep_state, n, {:reply, from, :already}}
end

{:ok, pid} = Turnstile.start_link()
IO.inspect([Turnstile.push(pid), Turnstile.coin(pid), Turnstile.push(pid)])
# [:blocked, :unlocked, :passed]
```
{% endraw %}

## Cuándo no usarlos

- Un `Singleton` como proceso global serializa a todos los que llaman en un solo buzón. Si es solo código, usá un módulo.
- Un proceso no es un objeto. Se crea para tener concurrencia, estado compartido o aislar fallas, no para ordenar código.
- Un Strategy con una sola implementación es indirección sin beneficio. Esperá el segundo caso.

</div>
