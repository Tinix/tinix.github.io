---
layout: post
title: 'FILE SYSTEM MARKED CLEAN'
title_es: 'FILE SYSTEM MARKED CLEAN'
date: '2014-02-20 17:35:14 -0300'
categories: freebsd
tags: [freebsd, ufs, sysadmin]
archive: true
comments: true
bilingual: true
---

<div data-i18n="en" markdown="1">

FreeBSD's UFS usually does an excellent job preventing file system corruption, but even the best system gets messy once in a while. One thing you may run into are mangled entries, which usually end in a kernel error:

```
/mnt/ada0p2: bad dir ino 16392 at offset 512: mangled entry
panic: ufs_dirbad: bad dir
```

It is usually a sign of serious corruption, often caused by hardware: memory, controller or disk. If it happens often, check the hardware first.

What you need to do is reboot into single user mode and check the device:

```bash
fsck -y /dev/ada0p2
```

```
** Phase 1 - Check Blocks and Sizes
** Phase 2 - Check Pathnames
** Phase 3 - Check Connectivity
** Phase 4 - Check Reference Counts
** Phase 5 - Check Cyl groups
***** FILE SYSTEM MARKED CLEAN *****
```

Careful: since `fsck` does not always fix mangled entries, do not fully trust the clean message. Make a backup, `reboot`, and if the panic comes back with the same inode, the damage cannot be repaired with `fsck`.

</div>
<div data-i18n="es" markdown="1">

UFS de FreeBSD por lo general hace un trabajo excelente para evitar la corrupción del sistema de archivos, pero hasta el mejor sistema se desordena de vez en cuando. Una de las cosas que podés encontrar son las entradas destrozadas, que suelen terminar en un error del kernel:

```
/mnt/ada0p2: bad dir ino 16392 at offset 512: mangled entry
panic: ufs_dirbad: bad dir
```

Suele ser señal de corrupción grave, muchas veces por hardware: memoria, controlador o disco. Si se repite seguido, revisá el hardware antes que nada.

Lo que hay que hacer es reiniciar en modo monousuario y revisar el dispositivo:

```bash
fsck -y /dev/ada0p2
```

```
** Phase 1 - Check Blocks and Sizes
** Phase 2 - Check Pathnames
** Phase 3 - Check Connectivity
** Phase 4 - Check Reference Counts
** Phase 5 - Check Cyl groups
***** FILE SYSTEM MARKED CLEAN *****
```

Ojo: como `fsck` no siempre arregla las entradas destrozadas, no hay que confiar del todo en el mensaje de sistema limpio. Hacé una copia de seguridad, reiniciá con `reboot` y, si vuelve el pánico con el mismo inodo, el daño no se puede reparar con `fsck`.

</div>
