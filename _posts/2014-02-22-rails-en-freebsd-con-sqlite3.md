---
layout: post
title: 'Rails funcionó en FreeBSD con SQLite3, solo hubo problemas con Node.js'
date: '2014-02-22 01:49:29 -0300'
categories: ruby freebsd
tags: [ruby, rails, freebsd, nodejs]
archive: true
comments: true
---

```
$ rails -v
Rails 4.0.2
$ ruby -v
ruby 1.9.3p484 (2013-11-22 revision 43786) [amd64-freebsd10]
```

Después de crear un proyecto nuevo, al ejecutar el servidor aparecía este aviso:

```
warning: Insecure world writable dir /usr in PATH, mode 040777
```

Y además un error porque faltaba un runtime de JavaScript. Se resuelve instalando Node.js como root:

```bash
cd /usr/ports/www/node/ && make install clean
```

Con eso Rails arranca:

```
$ rails s
=> Booting WEBrick
=> Rails 4.0.2 application starting in development on http://0.0.0.0:3000
[2014-02-21 22:22:30] INFO  WEBrick 1.3.1
```

Queda por corregir el aviso de permisos: `/usr` no debería ser escribible por cualquiera (`chmod 755 /usr`).
