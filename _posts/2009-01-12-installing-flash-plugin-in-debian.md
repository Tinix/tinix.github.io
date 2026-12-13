---
layout: post
title: "Installing the Flash plugin in Debian"
title_es: "Instalar el plugin de Flash en Debian"
date: '2009-01-12 12:00:00 -0300'
categories: linux
tags: [linux, debian, flash]
image: /images/debian-logo.png
bilingual: true
weblog: true
comments: true
---

<div data-i18n="en" markdown="1">

A simple way to install the Flash plugin on Debian. First add the repository to `/etc/apt/sources.list`:

```text
deb http://security.debian.org/ lenny/updates main
deb-src http://security.debian.org/ lenny/updates main
deb http://ftp.iitm.ac.in/debian sid main non-free contrib   # added line
```

Then update and install the package:

```bash
sudo aptitude update
sudo aptitude install flashplugin-nonfree
```

Great! Now you can reload your favourite web page.

*Note from 2026:* Flash is no longer supported, and mixing `sid` into a stable system is not a good idea.

</div>
<div data-i18n="es" markdown="1">

Una forma simple de instalar el plugin de Flash en Debian. Primero se agrega el repositorio en `/etc/apt/sources.list`:

```text
deb http://security.debian.org/ lenny/updates main
deb-src http://security.debian.org/ lenny/updates main
deb http://ftp.iitm.ac.in/debian sid main non-free contrib   # added line
```

Después se actualiza y se instala el paquete:

```bash
sudo aptitude update
sudo aptitude install flashplugin-nonfree
```

¡Genial! Ya podés recargar tu página favorita.

*Nota de 2026:* Flash ya no tiene soporte, y mezclar `sid` en un sistema estable no es buena idea.

</div>
