---
title: 'Tailwind on FreeBSD: no binary, no problem'
layout: post
title_es: 'Tailwind en FreeBSD: sin binario, pero funciona'
date: '2026-12-27 08:00:00 -0300'
categories: freebsd
tags:
- freebsd
- tailwind
- phoenix
- elixir
- daisyui
image: "/images/freebsd.jpeg"
excerpt: Tailwind does not publish its standalone binary for FreeBSD. This is how
  I got it working with Phoenix and daisyUI, JIT included.
bilingual: true
comments: true
---

<div data-i18n="en" markdown="1">

I set up a Elixir/Phoenix project on FreeBSD 15.2 and most of it fell into place quickly. Tailwind did not.

## The binary that does not exist

Phoenix does not need Node to use Tailwind: it downloads a standalone executable. Tailwind publishes it for Linux, macOS and Windows, but not for FreeBSD. Phoenix asked for `tailwindcss-freebsd-x64`, got a 404, and tried again. And again.

esbuild, on the other hand, does publish a FreeBSD build, and it works as is.

The way out is npm. The Tailwind CLI is also an npm package, and its native parts do have FreeBSD x64 builds.

## The right file with the wrong name

Having the CLI is not enough: Phoenix has to find it. I already had a file at `_build/tailwind-freebsd-x64`, and Phoenix ignored it and kept downloading. The reason is in the source of the `tailwind` package for Elixir (0.5.2 here): the path it checks ends with the version.

```
_build/tailwind-freebsd-x64         # ignored
_build/tailwind-freebsd-x64-4.3.3   # this is the one
```

If that file exists, there is no download. A symbolic link to the npm CLI, with that exact name, stopped the loop.

## Can't resolve 'tailwindcss'

With the link in place, Tailwind started and failed with this:

```
Error: Can't resolve 'tailwindcss' in 'assets/css'
```

The standalone executable carries the `tailwindcss` package inside. The npm CLI looks for it on disk, and a global npm install hides it deep inside its own folder, where my project cannot see it.

My first fix was a link inside `_build/dev`, because Phoenix adds that folder to `NODE_PATH`. It worked, but only for the `dev` environment, and it would vanish the next time I deleted `_build`. The CLI also searches `node_modules`, so the link ended up in `assets/node_modules`, which git already ignored.

## daisyUI "does not accept options"

One error less, one error more:

```
Error: The plugin "daisyui/packages/bundle/daisyui" does not accept options
```

daisyUI does accept options, so the message was misleading. Tailwind decides by looking for a mark on the plugin, `__isOptionsFunction`. daisyUI ships each plugin twice, as `.js` and as `.mjs`, so I loaded all of them with Node and looked for the mark:

```
daisyui.js          object     __isOptionsFunction = undefined
daisyui.mjs         function   __isOptionsFunction = true
daisyui-theme.js    object     __isOptionsFunction = undefined
daisyui-theme.mjs   function   __isOptionsFunction = true
```

There it was. Loaded by Node, the `.js` arrives wrapped in an extra object and the mark is lost. Tailwind was picking the `.js`. I linked the `.mjs` files under the `.js` names, and the CSS finally compiled.

## The whole fix

Run this from the root of the project, after `mix deps.get`:

```sh
# 1. The CLI, from npm (same version as config/config.exs)
npm install -g @tailwindcss/cli@4.3.3

# 2. Put it where Phoenix looks for the binary
mkdir -p _build
ln -s "$(command -v tailwindcss)" _build/tailwind-freebsd-x64-4.3.3

# 3. Let it find the tailwindcss package
mkdir -p assets/node_modules/daisyui/packages/bundle
ln -s "$(npm root -g)/@tailwindcss/cli/node_modules/tailwindcss" \
  assets/node_modules/tailwindcss

# 4. Give it the .mjs version of daisyUI
for f in daisyui daisyui-theme; do
  ln -s "../../../../../deps/daisyui/packages/bundle/$f.mjs" \
    "assets/node_modules/daisyui/packages/bundle/$f.js"
done

mix tailwind my_app
```

The result was `Done in 278ms`, with daisyUI and its themes in the CSS. No file in the repository changed: `_build` and `assets/node_modules` are both ignored by git. That also means you repeat the steps on a fresh clone. On ARM, the file name is `tailwind-freebsd-arm64-4.3.3`; I only tested x64.

When you upgrade Tailwind, change the version in npm, in the config and in the name of the link. The link runs whatever npm has installed, no matter what its name says.

## And the JIT?

Tailwind used to generate a huge CSS file and then remove what you did not use. The just-in-time engine turned that around: it reads your templates and generates only the classes it finds. It arrived in Tailwind 2.1 as an option, and since 3.0 it is simply how Tailwind works. There is nothing to turn on.

What I wanted to know was whether it kept up on FreeBSD while I was editing. With `mix phx.server` running, I added a class that nobody would have written before:

```html
class="mt-[1237px]"
```

It showed up in the CSS within seconds and the live reload fired. For that last part you need `inotify-tools`, which is in FreeBSD's packages.

## Tailwind was not the only one

A few more things came up on the same machine:

- **PostgreSQL extensions.** The `citext` migration failed until I installed `postgresql17-contrib`, which is a separate package.
- **Native dependencies.** `gmake` and `cmake` are needed to build some of the Elixir libraries.
- **IPv6 only.** A Phoenix release listens on IPv6 by default, and FreeBSD does not accept IPv4 connections on that socket. The reverse proxy has to point to `[::1]:4000`, not to `127.0.0.1:4000`.
- **"Unsupported platform: freebsd".** Playwright said it, so I checked the pages with Firefox. The Gigalixir command line tool said something very similar, and there I used FreeBSD's Linux compatibility layer: the official Linux version installed and ran.

I also built a production release on FreeBSD with these same links, and the minified CSS came out fine.

## If you prefer a package

The ports tree also has `www/tailwindcss4`, which builds the CLI for FreeBSD. I have not tried it with this project yet, but it looks like the tidier path.

FreeBSD asks you to understand what you are running a little more often. None of these problems was FreeBSD failing: most were tools that never expected to find it there. Now I know how Phoenix finds Tailwind.
</div>
<div data-i18n="es" markdown="1">

Preparé un proyecto Elixir/Phoenix en FreeBSD 15.2 y casi todo se acomodó rápido. Tailwind, no...

## El binario que no existe

Phoenix no necesita Node para usar Tailwind: descarga un ejecutable independiente. Tailwind lo publica para Linux, macOS y Windows, pero no para FreeBSD. Phoenix pedía `tailwindcss-freebsd-x64`, recibía un 404 y volvía a intentar. Una y otra vez.

esbuild, en cambio, sí publica una versión para FreeBSD, y funciona sin hacer nada.

La salida es npm. El CLI de Tailwind también es un paquete de npm, y sus partes nativas sí tienen versión para FreeBSD x64.

## El archivo correcto con el nombre equivocado

Con tener el CLI no alcanza: Phoenix lo tiene que encontrar. Yo ya tenía un archivo en `_build/tailwind-freebsd-x64`, y Phoenix lo ignoraba y seguía descargando. La razón está en el código del paquete `tailwind` de Elixir (acá, el 0.5.2): la ruta que revisa termina con la versión.

```
_build/tailwind-freebsd-x64         # lo ignora
_build/tailwind-freebsd-x64-4.3.3   # este es el que busca
```

Si ese archivo existe, no descarga nada. Un enlace simbólico al CLI de npm, con ese nombre exacto, cortó el bucle.

## Can't resolve 'tailwindcss'

Con el enlace en su lugar, Tailwind arrancó y falló con esto:

```
Error: Can't resolve 'tailwindcss' in 'assets/css'
```

El ejecutable independiente trae el paquete `tailwindcss` adentro. El CLI de npm lo busca en el disco, y una instalación global de npm lo deja escondido dentro de su propia carpeta, donde mi proyecto no lo ve.

Mi primer arreglo fue un enlace dentro de `_build/dev`, porque Phoenix agrega esa carpeta a `NODE_PATH`. Funcionó, pero solo para el entorno `dev`, y se iba a perder la próxima vez que borrara `_build`. El CLI también busca en `node_modules`, así que el enlace terminó en `assets/node_modules`, que git ya ignoraba.

## daisyUI "does not accept options"

Un error menos, un error más:

```
Error: The plugin "daisyui/packages/bundle/daisyui" does not accept options
```

daisyUI sí acepta opciones, así que el mensaje despistaba. Tailwind lo decide buscando una marca en el plugin, `__isOptionsFunction`. daisyUI trae cada plugin dos veces, como `.js` y como `.mjs`, así que los cargué todos con Node y busqué la marca:

```
daisyui.js          object     __isOptionsFunction = undefined
daisyui.mjs         function   __isOptionsFunction = true
daisyui-theme.js    object     __isOptionsFunction = undefined
daisyui-theme.mjs   function   __isOptionsFunction = true
```

Ahí estaba. Cuando lo carga Node, el `.js` llega envuelto en un objeto de más y la marca se pierde. Tailwind elegía el `.js`. Enlacé los `.mjs` con los nombres de los `.js`, y el CSS por fin compiló.

## La solución completa

Se ejecuta desde la raíz del proyecto, después de `mix deps.get`:

```sh
# 1. El CLI, desde npm (la misma versión que config/config.exs)
npm install -g @tailwindcss/cli@4.3.3

# 2. Ponerlo donde Phoenix busca el binario
mkdir -p _build
ln -s "$(command -v tailwindcss)" _build/tailwind-freebsd-x64-4.3.3

# 3. Que encuentre el paquete tailwindcss
mkdir -p assets/node_modules/daisyui/packages/bundle
ln -s "$(npm root -g)/@tailwindcss/cli/node_modules/tailwindcss" \
  assets/node_modules/tailwindcss

# 4. Darle la versión .mjs de daisyUI
for f in daisyui daisyui-theme; do
  ln -s "../../../../../deps/daisyui/packages/bundle/$f.mjs" \
    "assets/node_modules/daisyui/packages/bundle/$f.js"
done

mix tailwind my_app
```

El resultado fue `Done in 278ms`, con daisyUI y sus temas en el CSS. No cambió ningún archivo del repositorio: git ignora tanto `_build` como `assets/node_modules`. Por eso mismo, en un clon nuevo hay que repetir los pasos. En ARM el archivo se llama `tailwind-freebsd-arm64-4.3.3`; yo solo probé x64.

Cuando actualices Tailwind, cambiá la versión en npm, en la configuración y en el nombre del enlace. El enlace ejecuta lo que npm tenga instalado, diga lo que diga su nombre.

## ¿Y el JIT?

Antes, Tailwind generaba un CSS enorme y después sacaba lo que no usabas. El motor *just-in-time* lo dio vuelta: lee tus plantillas y genera solo las clases que encuentra. Llegó en Tailwind 2.1 como opción, y desde la 3.0 es directamente la forma en que funciona Tailwind. No hay nada que activar.

Lo que yo quería saber era si en FreeBSD me seguía el ritmo mientras editaba. Con `mix phx.server` corriendo, agregué una clase que nadie habría escrito antes:

```html
class="mt-[1237px]"
```

Apareció en el CSS en segundos y se disparó la recarga en vivo. Para esto último hace falta `inotify-tools`, que está en los paquetes de FreeBSD.

## Tailwind no fue el único

En la misma máquina aparecieron algunas cosas más:

- **Extensiones de PostgreSQL.** La migración de `citext` falló hasta que instalé `postgresql17-contrib`, que es un paquete aparte.
- **Dependencias nativas.** Hacen falta `gmake` y `cmake` para compilar algunas de las bibliotecas de Elixir.
- **Solo IPv6.** Una release de Phoenix escucha en IPv6 por defecto, y FreeBSD no acepta conexiones IPv4 en ese socket. El proxy inverso tiene que apuntar a `[::1]:4000`, no a `127.0.0.1:4000`.
- **"Unsupported platform: freebsd".** Lo dijo Playwright, así que revisé las páginas con Firefox. La herramienta de línea de comandos de Gigalixir dijo algo muy parecido, y ahí usé la capa de compatibilidad con Linux de FreeBSD: la versión oficial para Linux se instaló y funcionó.

También armé una release de producción en FreeBSD con estos mismos enlaces, y el CSS minificado salió bien.

## Si preferís un paquete

El árbol de ports también tiene `www/tailwindcss4`, que arma el CLI para FreeBSD. Todavía no lo probé con este proyecto, pero parece el camino más prolijo.

FreeBSD te pide un poco más seguido que entiendas lo que estás ejecutando. En ninguno de estos problemas falló FreeBSD: casi todos eran herramientas que nunca esperaron encontrarlo ahí. Ahora sé cómo encuentra Phoenix a Tailwind.

</div>
