---
layout: post
title: "Erlang in depth: processes, mailboxes and failure"
title_es: "Erlang a fondo: procesos, buzones y fallas"
date: '2025-09-15 12:00:00 -0300'
categories: erlang
tags: [erlang, otp, beam, concurrency]
image: /images/erlang-logo.png
bilingual: true
retro: true
comments: true
---

<div data-i18n="en" markdown="1">

Erlang was born at Ericsson for telephone switches, where stopping was not an option. It has pattern matching (Elixir inherits it from here) and single assignment. But what sets it apart is how it treats failure.

## Processes

A process is not an OS thread. It has its own heap and its own garbage collection, and it shares nothing: it communicates by sending messages. One process crashing does not corrupt another one's memory.

## Request and reply, done properly

A naive call hangs forever if the server dies, and a late reply stays in the mailbox. This handles the four cases:

{% raw %}
```erlang
#!/usr/bin/env escript
%% A safe request/reply: monitor, alias and timeout (OTP 24+).
-mode(compile).
call(Server, Request, Timeout) ->
    Ref = erlang:monitor(process, Server, [{alias, reply_demonitor}]),
    Server ! {call, Ref, Request},
    receive
        {Ref, Reply} ->
            {ok, Reply};
        {'DOWN', Ref, process, _, Reason} ->
            {error, Reason}
    after Timeout ->
        %% Deactivates the alias: a late reply is dropped, not queued
        erlang:demonitor(Ref, [flush]),
        {error, timeout}
    end.

loop() ->
    receive
        {call, Ref, {sleep, Ms}} ->
            timer:sleep(Ms),
            Ref ! {Ref, woke},
            loop();
        {call, Ref, crash} ->
            exit({crashed, Ref});
        {call, Ref, {echo, X}} ->
            Ref ! {Ref, X},
            loop()
    end.

main(_) ->
    Server = spawn(fun loop/0),
    {ok, hi} = call(Server, {echo, hi}, 1000),
    {error, timeout} = call(Server, {sleep, 100}, 10),
    timer:sleep(200),
    {message_queue_len, 0} = process_info(self(), message_queue_len),
    {error, {crashed, _}} = call(Server, crash, 1000),
    {error, noproc} = call(Server, {echo, hi}, 1000),
    io:format("all cases pass~n").
```
{% endraw %}

Three things are happening here:

- **Monitor, not link.** A monitor is one way: the caller learns that the server died without dying with it.
- **Alias** (OTP 24). After the timeout the reference stops being a valid destination, so the late reply is dropped. `gen_server:call` uses this technique.
- **Selective receive** scans the mailbox. With a fresh reference matched in every clause, the compiler can skip the messages that were there before. Without it, a long mailbox costs O(n) on every receive.

## OTP: let it crash

Nobody writes the loop by hand in production. A `gen_server` holds the state and a supervisor decides what happens when it dies.

{% raw %}
```erlang
-module(counter).
-behaviour(gen_server).
-export([start_link/0, bump/0, value/0]).
-export([init/1, handle_call/3, handle_cast/2]).

start_link() -> gen_server:start_link({local, ?MODULE}, ?MODULE, [], []).
bump()       -> gen_server:cast(?MODULE, bump).
value()      -> gen_server:call(?MODULE, value).

init([])                     -> {ok, 0}.
handle_call(value, _From, N) -> {reply, N, N}.
handle_cast(bump, N)         -> {noreply, N + 1}.
```
{% endraw %}

{% raw %}
```erlang
-module(counter_sup).
-behaviour(supervisor).
-export([start_link/0, init/1]).

start_link() -> supervisor:start_link({local, ?MODULE}, ?MODULE, []).

init([]) ->
    %% More than 3 restarts in 5 seconds and the supervisor gives up
    Flags = #{strategy => one_for_one, intensity => 3, period => 5},
    Child = #{id => counter, start => {counter, start_link, []}},
    {ok, {Flags, [Child]}}.
```
{% endraw %}

{% raw %}
```erlang
-module(demo).
-export([run/0]).

run() ->
    {ok, _} = counter_sup:start_link(),
    counter:bump(),
    counter:bump(),
    2 = counter:value(),
    Old = whereis(counter),
    exit(Old, kill),
    timer:sleep(50),
    true = Old =/= whereis(counter),   %% a new process
    0 = counter:value(),               %% with clean state
    ok.
```
{% endraw %}

The restart brings back a **clean state**. That is the point: recover from a known place. If the state has to survive, it lives somewhere else.

The restart intensity is part of the design: a child that fails in a loop takes its supervisor down, and the problem escalates one level up the tree.

## Hot code upgrades

The VM keeps two versions of a module: current and old. A process jumps to the new one on its next fully qualified call (`?MODULE:loop(State)`). Loading a third version requires purging the old one, which kills the processes still running it.

</div>
<div data-i18n="es" markdown="1">

Erlang nació en Ericsson para centrales telefónicas, donde parar no era opción. Tiene pattern matching (Elixir lo hereda de acá) y asignación única. Pero lo que lo distingue es cómo trata las fallas.

## Procesos

Un proceso no es un hilo del sistema operativo. Tiene su propio heap y su propia recolección de basura, y no comparte nada: se comunica mandando mensajes. Que un proceso se caiga no corrompe la memoria de otro.

## Pedido y respuesta, bien hechos

Una llamada ingenua queda colgada para siempre si el servidor muere, y una respuesta tardía queda en el buzón. Esto maneja los cuatro casos:

{% raw %}
```erlang
#!/usr/bin/env escript
%% A safe request/reply: monitor, alias and timeout (OTP 24+).
-mode(compile).
call(Server, Request, Timeout) ->
    Ref = erlang:monitor(process, Server, [{alias, reply_demonitor}]),
    Server ! {call, Ref, Request},
    receive
        {Ref, Reply} ->
            {ok, Reply};
        {'DOWN', Ref, process, _, Reason} ->
            {error, Reason}
    after Timeout ->
        %% Deactivates the alias: a late reply is dropped, not queued
        erlang:demonitor(Ref, [flush]),
        {error, timeout}
    end.

loop() ->
    receive
        {call, Ref, {sleep, Ms}} ->
            timer:sleep(Ms),
            Ref ! {Ref, woke},
            loop();
        {call, Ref, crash} ->
            exit({crashed, Ref});
        {call, Ref, {echo, X}} ->
            Ref ! {Ref, X},
            loop()
    end.

main(_) ->
    Server = spawn(fun loop/0),
    {ok, hi} = call(Server, {echo, hi}, 1000),
    {error, timeout} = call(Server, {sleep, 100}, 10),
    timer:sleep(200),
    {message_queue_len, 0} = process_info(self(), message_queue_len),
    {error, {crashed, _}} = call(Server, crash, 1000),
    {error, noproc} = call(Server, {echo, hi}, 1000),
    io:format("all cases pass~n").
```
{% endraw %}

Acá pasan tres cosas:

- **Monitor, no link.** El monitor es de un solo sentido: el que llama se entera de que el servidor murió sin morirse con él.
- **Alias** (OTP 24). Después del timeout la referencia deja de ser un destino válido, así que la respuesta tardía se descarta. `gen_server:call` usa esta técnica.
- **El receive selectivo** recorre el buzón. Con una referencia nueva presente en todas las cláusulas, el compilador puede saltear los mensajes que ya estaban. Sin eso, un buzón largo cuesta O(n) en cada receive.

## OTP: dejalo caer

En producción nadie escribe el loop a mano. Un `gen_server` guarda el estado y un supervisor decide qué pasa cuando muere.

{% raw %}
```erlang
-module(counter).
-behaviour(gen_server).
-export([start_link/0, bump/0, value/0]).
-export([init/1, handle_call/3, handle_cast/2]).

start_link() -> gen_server:start_link({local, ?MODULE}, ?MODULE, [], []).
bump()       -> gen_server:cast(?MODULE, bump).
value()      -> gen_server:call(?MODULE, value).

init([])                     -> {ok, 0}.
handle_call(value, _From, N) -> {reply, N, N}.
handle_cast(bump, N)         -> {noreply, N + 1}.
```
{% endraw %}

{% raw %}
```erlang
-module(counter_sup).
-behaviour(supervisor).
-export([start_link/0, init/1]).

start_link() -> supervisor:start_link({local, ?MODULE}, ?MODULE, []).

init([]) ->
    %% More than 3 restarts in 5 seconds and the supervisor gives up
    Flags = #{strategy => one_for_one, intensity => 3, period => 5},
    Child = #{id => counter, start => {counter, start_link, []}},
    {ok, {Flags, [Child]}}.
```
{% endraw %}

{% raw %}
```erlang
-module(demo).
-export([run/0]).

run() ->
    {ok, _} = counter_sup:start_link(),
    counter:bump(),
    counter:bump(),
    2 = counter:value(),
    Old = whereis(counter),
    exit(Old, kill),
    timer:sleep(50),
    true = Old =/= whereis(counter),   %% a new process
    0 = counter:value(),               %% with clean state
    ok.
```
{% endraw %}

El reinicio trae un **estado limpio**. Esa es la idea: recuperarse desde un punto conocido. Si el estado tiene que sobrevivir, vive en otro lado.

La intensidad de reinicios es parte del diseño: un hijo que falla en bucle tira abajo a su supervisor, y el problema sube un nivel en el árbol.

## Actualización de código en caliente

La VM guarda dos versiones de un módulo: la actual y la anterior. Un proceso salta a la nueva en su próxima llamada con el módulo explícito (`?MODULE:loop(State)`). Cargar una tercera versión obliga a purgar la anterior, lo que mata a los procesos que todavía la están ejecutando.

</div>
