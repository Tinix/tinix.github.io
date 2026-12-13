---
layout: post
title: "Copying with scp: very powerful"
title_es: "Copiar con scp: muy potente"
date: '2008-10-23 12:00:00 -0300'
categories: linux
tags: [linux, scp, ssh, sysadmin]
image: /images/linux-logo.png
bilingual: true
weblog: true
comments: true
---

<div data-i18n="en" markdown="1">

The idea was to copy files from one machine to another and put them exactly where I want them, in a directory I have already created or in the one where they belong. `scp` is very powerful for this.

For example, my Mozilla directory with all its contents, bookmarks included:

```bash
scp -r .mozilla/firefox tinix@10.0.0.39:/home/tinix/.mozilla/
```

On the other machine, everything is there. For more information: `man scp` or `info scp`.

</div>
<div data-i18n="es" markdown="1">

La idea era copiar archivos de una máquina a otra y dejarlos justo donde quiero, en un directorio que ya creé o en el que corresponde. `scp` es muy potente para eso.

Por ejemplo, mi directorio de Mozilla con todo su contenido, marcadores incluidos:

```bash
scp -r .mozilla/firefox tinix@10.0.0.39:/home/tinix/.mozilla/
```

En la otra máquina aparece todo. Para más información: `man scp` o `info scp`.

</div>
