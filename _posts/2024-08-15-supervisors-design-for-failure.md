---
layout: post
title: "Supervisors: designing for failure"
title_es: "Supervisores: diseñar para la falla"
date: '2024-08-15 12:00:00 -0300'
categories: elixir
tags: [elixir, otp, supervisor, registry]
image: /images/elixir-logo.png
bilingual: true
retro: true
comments: true
---

<div data-i18n="en" markdown="1">

A supervision tree is an architecture decision: what restarts together, in which order, and what is allowed to stay dead.

{% raw %}
```elixir
defmodule Session do
  use GenServer, restart: :transient

  def start_link(user), do: GenServer.start_link(__MODULE__, user, name: via(user))
  def via(user), do: {:via, Registry, {Sessions, user}}
  def whereis(user), do: GenServer.whereis(via(user))

  @impl true
  def init(user), do: {:ok, user}
end

children = [
  {Registry, keys: :unique, name: Sessions},
  {DynamicSupervisor, name: SessionSupervisor, strategy: :one_for_one}
]

# rest_for_one: if the Registry dies, everything that depends on it restarts too
{:ok, _} = Supervisor.start_link(children, strategy: :rest_for_one)

{:ok, pid} = DynamicSupervisor.start_child(SessionSupervisor, {Session, "ana"})

# A crash is restarted...
Process.exit(pid, :kill)
Process.sleep(50)
IO.inspect(is_pid(Session.whereis("ana")) and Session.whereis("ana") != pid)  # true

# ...a normal exit is not, because the child is :transient
GenServer.stop(Session.whereis("ana"), :normal)
Process.sleep(50)
IO.inspect(Session.whereis("ana"))                                            # nil
```
{% endraw %}

## Strategies

| Strategy | When a child dies | Use it when |
|---|---|---|
| `:one_for_one` | Only that child restarts | Children are independent |
| `:one_for_all` | All restart | They share state that must stay coherent |
| `:rest_for_one` | It and the ones started after it | Later children depend on earlier ones |

## What a senior checks

- **Restart type:** `:permanent` always restarts, `:transient` only after an abnormal exit, `:temporary` never.
- **Order:** children start in the order listed and stop in reverse order.
- **Shutdown:** `terminate/2` only runs on shutdown if the process traps exits, and it has a time limit (5 seconds by default for workers).
- **Intensity:** more than 3 restarts in 5 seconds (the Elixir default) and the supervisor gives up, so the failure climbs one level.
- **Names:** use `Registry` with `:via`. Creating atoms per user would exhaust the atom table.

</div>
<div data-i18n="es" markdown="1">

Un árbol de supervisión es una decisión de arquitectura: qué se reinicia junto, en qué orden, y qué puede quedar muerto.

{% raw %}
```elixir
defmodule Session do
  use GenServer, restart: :transient

  def start_link(user), do: GenServer.start_link(__MODULE__, user, name: via(user))
  def via(user), do: {:via, Registry, {Sessions, user}}
  def whereis(user), do: GenServer.whereis(via(user))

  @impl true
  def init(user), do: {:ok, user}
end

children = [
  {Registry, keys: :unique, name: Sessions},
  {DynamicSupervisor, name: SessionSupervisor, strategy: :one_for_one}
]

# rest_for_one: if the Registry dies, everything that depends on it restarts too
{:ok, _} = Supervisor.start_link(children, strategy: :rest_for_one)

{:ok, pid} = DynamicSupervisor.start_child(SessionSupervisor, {Session, "ana"})

# A crash is restarted...
Process.exit(pid, :kill)
Process.sleep(50)
IO.inspect(is_pid(Session.whereis("ana")) and Session.whereis("ana") != pid)  # true

# ...a normal exit is not, because the child is :transient
GenServer.stop(Session.whereis("ana"), :normal)
Process.sleep(50)
IO.inspect(Session.whereis("ana"))                                            # nil
```
{% endraw %}

## Estrategias

| Estrategia | Cuando muere un hijo | Usala cuando |
|---|---|---|
| `:one_for_one` | Se reinicia solo ese | Los hijos son independientes |
| `:one_for_all` | Se reinician todos | Comparten estado que tiene que ser coherente |
| `:rest_for_one` | Ese y los que arrancaron después | Los de atrás dependen de los de adelante |

## Lo que mira un senior

- **Tipo de reinicio:** `:permanent` siempre, `:transient` solo ante una salida anormal, `:temporary` nunca.
- **Orden:** los hijos arrancan en el orden de la lista y se apagan al revés.
- **Apagado:** `terminate/2` solo corre en el shutdown si el proceso atrapa las salidas, y tiene un tiempo límite (5 segundos por defecto para workers).
- **Intensidad:** más de 3 reinicios en 5 segundos (el valor por defecto en Elixir) y el supervisor se rinde: la falla sube un nivel.
- **Nombres:** usá `Registry` con `:via`. Crear un átomo por usuario agotaría la tabla de átomos.

</div>
