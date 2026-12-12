---
layout: post
title: 'Changing the FreeBSD hostname to BSD'
title_es: 'Cambiar el hostname de FreeBSD a BSD'
date: '2014-02-21 13:29:06 -0300'
categories: freebsd
tags: [freebsd, sysadmin]
archive: true
comments: true
bilingual: true
---

<div data-i18n="en" markdown="1">

I decided to change the FreeBSD hostname to BSD, just with `sudo hostname BSD`. When I booted the next day there was a conflict and the machine kept restarting, so I had to boot into single user mode (option 2 of the boot menu).

In that mode the root file system is read-only. To mount it read-write:

```bash
mount -urw /
```

You may also need to mount the other UFS file systems, for example the one where your editor lives:

```bash
mount -a -t ufs
```

More information in the [FreeBSD Handbook](https://www.freebsd.org/doc/handbook/).

</div>
<div data-i18n="es" markdown="1">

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

</div>
