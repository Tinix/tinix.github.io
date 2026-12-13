---
layout: post
title: "Phoenix LiveView: streams and PubSub"
title_es: "Phoenix LiveView: streams y PubSub"
date: '2025-11-15 12:00:00 -0300'
categories: elixir
tags: [elixir, phoenix, liveview, pubsub, testing]
image: /images/liveview-logo.png
bilingual: true
retro: true
comments: true
---

<div data-i18n="en" markdown="1">

Each connected user in LiveView is a process on the server. Whatever you keep in `assigns` is multiplied by the number of users.

{% raw %}
```elixir
defmodule Demo.FeedLive do
  use Phoenix.LiveView

  @topic "feed"

  def mount(_params, _session, socket) do
    # mount runs twice: subscribe only on the connected (WebSocket) pass
    if connected?(socket), do: Phoenix.PubSub.subscribe(Demo.PubSub, @topic)

    # a stream does not keep the items in the server process memory
    {:ok, stream(socket, :events, [%{id: 1, text: "boot"}], limit: -50)}
  end

  def handle_info({:event, event}, socket) do
    {:noreply, stream_insert(socket, :events, event, limit: -50)}
  end

  def render(assigns) do
    ~H"""
    <ul id="events" phx-update="stream">
      <li :for={{dom_id, event} <- @streams.events} id={dom_id}><%= event.text %></li>
    </ul>
    """
  end
end
```
{% endraw %}

## The details that matter

- `mount/3` runs twice, once for the HTTP request and once for the WebSocket. Subscriptions and timers go behind `connected?/1`.
- `stream/4` sends the items to the browser and forgets them on the server.
- `limit: -50` keeps only the last 50 in the DOM.
- A PubSub broadcast copies the message to every subscriber. Send ids or small payloads.

## And it is testable without a browser

{% raw %}
```elixir
defmodule Demo.FeedLiveTest do
  use ExUnit.Case
  import Phoenix.ConnTest
  import Phoenix.LiveViewTest
  @endpoint Demo.Endpoint

  test "new events arrive through PubSub" do
    {:ok, view, html} = live_isolated(build_conn(), Demo.FeedLive)
    assert html =~ "boot"

    Phoenix.PubSub.broadcast(Demo.PubSub, "feed", {:event, %{id: 2, text: "deploy ok"}})

    assert render(view) =~ "deploy ok"
  end
end
```
{% endraw %}

</div>
<div data-i18n="es" markdown="1">

Cada usuario conectado en LiveView es un proceso en el servidor. Lo que guardes en `assigns` se multiplica por la cantidad de usuarios.

{% raw %}
```elixir
defmodule Demo.FeedLive do
  use Phoenix.LiveView

  @topic "feed"

  def mount(_params, _session, socket) do
    # mount runs twice: subscribe only on the connected (WebSocket) pass
    if connected?(socket), do: Phoenix.PubSub.subscribe(Demo.PubSub, @topic)

    # a stream does not keep the items in the server process memory
    {:ok, stream(socket, :events, [%{id: 1, text: "boot"}], limit: -50)}
  end

  def handle_info({:event, event}, socket) do
    {:noreply, stream_insert(socket, :events, event, limit: -50)}
  end

  def render(assigns) do
    ~H"""
    <ul id="events" phx-update="stream">
      <li :for={{dom_id, event} <- @streams.events} id={dom_id}><%= event.text %></li>
    </ul>
    """
  end
end
```
{% endraw %}

## Los detalles que importan

- `mount/3` corre dos veces: una para el pedido HTTP y otra para el WebSocket. Las suscripciones y los timers van detrás de `connected?/1`.
- `stream/4` manda los elementos al navegador y el servidor se olvida de ellos.
- `limit: -50` deja en el DOM solo los últimos 50.
- Un broadcast de PubSub copia el mensaje a cada suscriptor. Mandá ids o payloads chicos.

## Y se prueba sin navegador

{% raw %}
```elixir
defmodule Demo.FeedLiveTest do
  use ExUnit.Case
  import Phoenix.ConnTest
  import Phoenix.LiveViewTest
  @endpoint Demo.Endpoint

  test "new events arrive through PubSub" do
    {:ok, view, html} = live_isolated(build_conn(), Demo.FeedLive)
    assert html =~ "boot"

    Phoenix.PubSub.broadcast(Demo.PubSub, "feed", {:event, %{id: 2, text: "deploy ok"}})

    assert render(view) =~ "deploy ok"
  end
end
```
{% endraw %}

</div>
