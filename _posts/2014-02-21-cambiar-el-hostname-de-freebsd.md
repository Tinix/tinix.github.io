---
layout: post
title: 'Cambiar el hostname de FreeBSD a BSD'
date: '2014-02-21 13:29:06 -0300'
categories: freebsd
tags: [freebsd, sysadmin]
archive: true
comments: true
---

Se me dio por cambiar el hostname de FreeBSD a BSD, solamente con `sudo hostname BSD`. Al reiniciar al otro día había un conflicto y la máquina se reiniciaba sola, así que tuve que entrar en modo monousuario (opción 2 del menú de arranque).

En ese modo el sistema de archivos raíz está en solo lectura. Para montarlo en lectura y escritura:

```bash
mount -urw /
```

También puede hacer falta montar los demás sistemas de archivos UFS, por ejemplo donde está tu editor:

```bash
mount -a -t ufs
```

Más información en el [FreeBSD Handbook](https://www.freebsd.org/doc/handbook/).
