---
layout: post
title: 'How do you stop a frozen application?'
title_es: '¿Cómo se detiene una aplicación colgada?'
date: '2007-02-23 13:45:58 -0300'
categories: linux
tags: [linux, shell]
archive: true
comments: true
bilingual: true
---

<div data-i18n="en" markdown="1">

When an application does not respond, sometimes the only remedy is to kill it. There are graphical tools such as `xkill`, and command line ones such as `kill`.

First list the active processes and find the PID of the blocked application:

```bash
ps aux
```

Then kill it. The `-9` option sends the `SIGKILL` signal:

```bash
kill -9 PID
```

To see all the signals you can send, run `kill -l`.

In special cases `fuser` is useful to find and stop a process. For example, `fuser -v /dev/cdrom` shows which process is using the drive, and `fuser -k /dev/cdrom` kills it and releases the resource.

See you, Tinix

</div>
<div data-i18n="es" markdown="1">

Cuando una aplicación no responde, a veces el único remedio es matarla. Hay herramientas gráficas como `xkill`, y de línea de comandos como `kill`.

Primero listá los procesos activos y buscá el PID de la aplicación trabada:

```bash
ps aux
```

Después matalo. La opción `-9` envía la señal `SIGKILL`:

```bash
kill -9 PID
```

Para ver todas las señales que podés enviar, ejecutá `kill -l`.

En casos especiales, `fuser` sirve para encontrar y detener un proceso. Por ejemplo, `fuser -v /dev/cdrom` muestra qué proceso está usando la lectora, y `fuser -k /dev/cdrom` lo mata y libera el recurso.

Nos vemos, Tinix

</div>
