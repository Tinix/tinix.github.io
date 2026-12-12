---
layout: post
title: 'Rails worked on FreeBSD with SQLite3, only Node.js gave trouble'
title_es: 'Rails funcionó en FreeBSD con SQLite3, solo hubo problemas con Node.js'
date: '2014-02-22 01:49:29 -0300'
categories: ruby freebsd
tags: [ruby, rails, freebsd, nodejs]
archive: true
comments: true
bilingual: true
---

<div data-i18n="en" markdown="1">

```
$ rails -v
Rails 4.0.2
$ ruby -v
ruby 1.9.3p484 (2013-11-22 revision 43786) [amd64-freebsd10]
```

After creating a new project, running the server showed this warning:

```
warning: Insecure world writable dir /usr in PATH, mode 040777
```

There was also an error because a JavaScript runtime was missing. Installing Node.js as root fixes it:

```bash
cd /usr/ports/www/node/ && make install clean
```

With that, Rails starts:

```
$ rails s
=> Booting WEBrick
=> Rails 4.0.2 application starting in development on http://0.0.0.0:3000
[2014-02-21 22:22:30] INFO  WEBrick 1.3.1
```

The permissions warning is still to be fixed: `/usr` should not be world writable (`chmod 755 /usr`).

</div>
<div data-i18n="es" markdown="1">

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

</div>
