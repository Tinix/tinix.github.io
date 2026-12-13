---
layout: post
title: "GenServer without bottlenecks"
title_es: "GenServer sin cuellos de botella"
date: '2024-02-15 12:00:00 -0300'
categories: elixir
tags: [elixir, otp, genserver, ets, concurrency]
image: /images/elixir-logo.png
bilingual: true
retro: true
comments: true
---

<div data-i18n="en" markdown="1">

A GenServer handles **one message at a time**. That gives you consistency for free, and it is also how a single process ends up serialising your whole application.

## Reads in ETS, writes in the owner

{% raw %}
```elixir
defmodule RateCache do
  use GenServer
  @table __MODULE__

  def start_link(_), do: GenServer.start_link(__MODULE__, :ok, name: __MODULE__)

  # Reads go straight to ETS, from the caller process: no mailbox in the middle
  def get(key) do
    case :ets.lookup(@table, key) do
      [{^key, value}] -> {:ok, value}
      [] -> :error
    end
  end

  # Writes are serialised by the owner process
  def put(key, value), do: GenServer.call(__MODULE__, {:put, key, value})

  @impl true
  def init(:ok) do
    :ets.new(@table, [:named_table, :protected, read_concurrency: true])
    # Do not block the supervisor: finish booting in handle_continue
    {:ok, %{}, {:continue, :warm_up}}
  end

  @impl true
  def handle_continue(:warm_up, state) do
    :ets.insert(@table, {:vat, 21})
    {:noreply, state}
  end

  @impl true
  def handle_call({:put, key, value}, _from, state) do
    :ets.insert(@table, {key, value})
    {:reply, :ok, state}
  end
end

{:ok, _} = RateCache.start_link([])
:ok = RateCache.put(:usd, 1450)
IO.inspect({RateCache.get(:vat), RateCache.get(:usd)})   # {{:ok, 21}, {:ok, 1450}}

# A call timeout does NOT stop the work in the server
defmodule Slow do
  use GenServer
  def init(parent), do: {:ok, parent}

  def handle_call(:work, _from, parent) do
    Process.sleep(100)
    send(parent, :finished_anyway)
    {:reply, :ok, parent}
  end
end

{:ok, slow} = GenServer.start_link(Slow, self())

try do
  GenServer.call(slow, :work, 10)
catch
  :exit, {:timeout, _} -> IO.puts("caller gave up")      # caller gave up
end

receive do
  :finished_anyway -> IO.puts("server finished anyway")  # server finished anyway
end
```
{% endraw %}

- `read_concurrency` lets thousands of processes read without queueing behind each other.
- `handle_continue/2` runs before any other message, so `init/1` returns fast and the supervision tree keeps booting.
- A `:protected` table dies with its owner. That is right for a cache you can rebuild, not for data you cannot lose.

## Timeouts and backpressure

The second example is the one that surprises people: the timeout belongs to the **caller**. The server keeps working, so a naive retry doubles the load.

And `cast` has no backpressure at all: if producers are faster than the consumer, the mailbox grows until memory runs out. Prefer `call` when you need the client to slow down.

</div>
<div data-i18n="es" markdown="1">

Un GenServer atiende **un mensaje a la vez**. Eso te da consistencia gratis, y también es la forma en que un solo proceso termina serializando toda tu aplicación.

## Lecturas en ETS, escrituras en el dueño

{% raw %}
```elixir
defmodule RateCache do
  use GenServer
  @table __MODULE__

  def start_link(_), do: GenServer.start_link(__MODULE__, :ok, name: __MODULE__)

  # Reads go straight to ETS, from the caller process: no mailbox in the middle
  def get(key) do
    case :ets.lookup(@table, key) do
      [{^key, value}] -> {:ok, value}
      [] -> :error
    end
  end

  # Writes are serialised by the owner process
  def put(key, value), do: GenServer.call(__MODULE__, {:put, key, value})

  @impl true
  def init(:ok) do
    :ets.new(@table, [:named_table, :protected, read_concurrency: true])
    # Do not block the supervisor: finish booting in handle_continue
    {:ok, %{}, {:continue, :warm_up}}
  end

  @impl true
  def handle_continue(:warm_up, state) do
    :ets.insert(@table, {:vat, 21})
    {:noreply, state}
  end

  @impl true
  def handle_call({:put, key, value}, _from, state) do
    :ets.insert(@table, {key, value})
    {:reply, :ok, state}
  end
end

{:ok, _} = RateCache.start_link([])
:ok = RateCache.put(:usd, 1450)
IO.inspect({RateCache.get(:vat), RateCache.get(:usd)})   # {{:ok, 21}, {:ok, 1450}}

# A call timeout does NOT stop the work in the server
defmodule Slow do
  use GenServer
  def init(parent), do: {:ok, parent}

  def handle_call(:work, _from, parent) do
    Process.sleep(100)
    send(parent, :finished_anyway)
    {:reply, :ok, parent}
  end
end

{:ok, slow} = GenServer.start_link(Slow, self())

try do
  GenServer.call(slow, :work, 10)
catch
  :exit, {:timeout, _} -> IO.puts("caller gave up")      # caller gave up
end

receive do
  :finished_anyway -> IO.puts("server finished anyway")  # server finished anyway
end
```
{% endraw %}

- `read_concurrency` permite que miles de procesos lean sin hacer cola.
- `handle_continue/2` corre antes que cualquier otro mensaje, así `init/1` vuelve rápido y el árbol de supervisión sigue arrancando.
- Una tabla `:protected` muere con su dueño. Está bien para un cache que se puede reconstruir, no para datos que no podés perder.

## Timeouts y backpressure

El segundo ejemplo es el que sorprende: el timeout es del **que llama**. El servidor sigue trabajando, así que un reintento ingenuo duplica la carga.

Y `cast` no tiene ningún backpressure: si los productores son más rápidos que el consumidor, el buzón crece hasta agotar la memoria. Usá `call` cuando necesitás que el cliente frene.

</div>
