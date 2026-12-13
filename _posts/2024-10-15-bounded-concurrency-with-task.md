---
layout: post
title: "Bounded concurrency with Task"
title_es: "Concurrencia con límites usando Task"
date: '2024-10-15 12:00:00 -0300'
categories: elixir
tags: [elixir, concurrency, task, backpressure]
image: /images/elixir-logo.png
bilingual: true
retro: true
comments: true
---

<div data-i18n="en" markdown="1">

Spawning a process is cheap. The database, the external API and the memory behind it are not. The hard part of concurrency is putting a limit on it.

{% raw %}
```elixir
# Bounded concurrency: never more than max_concurrency jobs in flight
running = :counters.new(2, [])

job = fn n ->
  :counters.add(running, 1, 1)
  :counters.put(running, 2, max(:counters.get(running, 2), :counters.get(running, 1)))
  Process.sleep(if n == 5, do: 500, else: 20)
  :counters.add(running, 1, -1)
  n * 2
end

{:ok, supervisor} = Task.Supervisor.start_link()

results =
  Task.Supervisor.async_stream_nolink(supervisor, 1..10, job,
    max_concurrency: 3,
    timeout: 200,
    on_timeout: :kill_task
  )
  |> Enum.to_list()

IO.inspect(Enum.take(results, 5))
# [ok: 2, ok: 4, ok: 6, ok: 8, exit: :timeout]
IO.inspect(Enum.count(results, &match?({:ok, _}, &1)))   # 9
IO.inspect(:counters.get(running, 2) <= 3)               # true
```
{% endraw %}

- `max_concurrency` is the backpressure: a new element is taken only when a slot is free. By default it is the number of schedulers.
- `async_stream_nolink` under a `Task.Supervisor` means a failing job does not take the caller down.
- `on_timeout: :kill_task` turns a slow job into `{:exit, :timeout}` that you can handle. The default kills the caller.
- Results come back in input order. Set `ordered: false` if one slow job should not hold back the rest.

</div>
<div data-i18n="es" markdown="1">

Crear un proceso es barato. La base, la API externa y la memoria que hay detrás, no. Lo difícil de la concurrencia es ponerle un límite.

{% raw %}
```elixir
# Bounded concurrency: never more than max_concurrency jobs in flight
running = :counters.new(2, [])

job = fn n ->
  :counters.add(running, 1, 1)
  :counters.put(running, 2, max(:counters.get(running, 2), :counters.get(running, 1)))
  Process.sleep(if n == 5, do: 500, else: 20)
  :counters.add(running, 1, -1)
  n * 2
end

{:ok, supervisor} = Task.Supervisor.start_link()

results =
  Task.Supervisor.async_stream_nolink(supervisor, 1..10, job,
    max_concurrency: 3,
    timeout: 200,
    on_timeout: :kill_task
  )
  |> Enum.to_list()

IO.inspect(Enum.take(results, 5))
# [ok: 2, ok: 4, ok: 6, ok: 8, exit: :timeout]
IO.inspect(Enum.count(results, &match?({:ok, _}, &1)))   # 9
IO.inspect(:counters.get(running, 2) <= 3)               # true
```
{% endraw %}

- `max_concurrency` es el backpressure: se toma un elemento nuevo solo cuando se libera un lugar. Por defecto es la cantidad de schedulers.
- `async_stream_nolink` bajo un `Task.Supervisor` hace que un trabajo que falla no tire abajo al que llama.
- `on_timeout: :kill_task` convierte un trabajo lento en `{:exit, :timeout}`, que podés manejar. Por defecto se muere el que llama.
- Los resultados vuelven en el orden de entrada. Usá `ordered: false` si un trabajo lento no tiene que frenar a los demás.

</div>
