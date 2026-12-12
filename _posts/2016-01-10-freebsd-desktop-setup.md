---
layout: post
title: 'FreeBSD: configuring a desktop system'
title_es: 'FreeBSD: configurar un sistema de escritorio'
date: '2016-01-10 16:18:53 -0300'
categories: freebsd
tags: [freebsd, sysadmin, desktop]
archive: true
comments: true
bilingual: true
---

<div data-i18n="en" markdown="1">

*Written for FreeBSD 10. Some packages here, such as HAL and Flash, are no longer used.*

Update the ports tree and install portmaster:

```bash
portsnap fetch extract
cd /usr/ports/ports-mgmt/portmaster && make install clean
pkg upgrade
portmaster -a
```

Install your editor, then Xorg and GNOME 3:

```bash
pkg install emacs xorg gnome3
```

In `/etc/rc.conf`:

```
hald_enable="YES"
dbus_enable="YES"
```

In `/etc/sysctl.conf`:

```
kern.ipc.shm_allow_removed=1
```

Base applications:

```bash
pkg install chromium htop wget mc icedtea-web
mkdir -p /usr/local/share/chromium/plugins
ln -s /usr/local/lib/IcedTeaPlugin.so /usr/local/share/chromium/plugins/
```

Linux compatibility. In `/etc/fstab`:

```
linproc /compat/linux/proc linprocfs rw 0 0
```

In `/boot/loader.conf`:

```
linux_load="YES"
```

Then, for Flash:

```bash
pkg install nspluginwrapper
cd /usr/ports/www/linux-f10-flashplugin11 && make install clean
ln -s /usr/local/lib/browser_plugins/linux-f10-flashplugin/libflashplayer.so /usr/local/lib/browser_plugins/
# as a normal user
nspluginwrapper -v -a -i
```

VirtualBox:

```bash
pkg install virtualbox-ose
pw usermod user -G vboxusers
```

```
# /boot/loader.conf
vboxdrv_load="YES"

# /etc/devfs.conf
own  vboxnetctl root:vboxusers
perm vboxnetctl 0660
```

Printing with CUPS:

```bash
pkg install cups foomatic-filters
pw groupmod cups -m root,user
```

```
# /etc/rc.conf
lpd_enable="NO"
cupsd_enable="YES"
```

Mounting USB drives:

```bash
pkg install thunar-vfs fusefs-libs fusefs-ntfs fusefs-ext4fuse
pw groupmod operator -m user
pw groupmod wheel -m user
```

```
# /boot/loader.conf
fuse_load="YES"

# /etc/fstab
proc  /proc    procfs  rw 0 0
fdesc /dev/fd  fdescfs rw 0 0

# /etc/sysctl.conf
vfs.usermount=1

# /etc/devfs.conf
perm /dev/cd0 0666
perm /dev/da0 0666
perm /dev/pass0 0666
perm /dev/xpt0 0666

# /etc/devfs.rules
[devfsrules_common=7]
add path 'da[0-9]*' mode 666
add path 'cd[0-9]*' mode 666
add path 'usb/*' mode 666

# /etc/rc.conf
devfs_system_ruleset="devfsrules_common"
```

The rest of the applications:

```bash
pkg install vlc libreoffice xarchiver rar unrar p7zip filezilla epdfview gimp xfburn ristretto gtk-murrine-engine
```

Enjoy FreeBSD!

</div>
<div data-i18n="es" markdown="1">

*Escrito para FreeBSD 10. Algunos paquetes de acá, como HAL y Flash, ya no se usan.*

Actualizá el árbol de ports e instalá portmaster:

```bash
portsnap fetch extract
cd /usr/ports/ports-mgmt/portmaster && make install clean
pkg upgrade
portmaster -a
```

Instalá tu editor y después Xorg y GNOME 3:

```bash
pkg install emacs xorg gnome3
```

En `/etc/rc.conf`:

```
hald_enable="YES"
dbus_enable="YES"
```

En `/etc/sysctl.conf`:

```
kern.ipc.shm_allow_removed=1
```

Aplicaciones base:

```bash
pkg install chromium htop wget mc icedtea-web
mkdir -p /usr/local/share/chromium/plugins
ln -s /usr/local/lib/IcedTeaPlugin.so /usr/local/share/chromium/plugins/
```

Compatibilidad con Linux. En `/etc/fstab`:

```
linproc /compat/linux/proc linprocfs rw 0 0
```

En `/boot/loader.conf`:

```
linux_load="YES"
```

Después, para Flash:

```bash
pkg install nspluginwrapper
cd /usr/ports/www/linux-f10-flashplugin11 && make install clean
ln -s /usr/local/lib/browser_plugins/linux-f10-flashplugin/libflashplayer.so /usr/local/lib/browser_plugins/
# as a normal user
nspluginwrapper -v -a -i
```

VirtualBox:

```bash
pkg install virtualbox-ose
pw usermod user -G vboxusers
```

```
# /boot/loader.conf
vboxdrv_load="YES"

# /etc/devfs.conf
own  vboxnetctl root:vboxusers
perm vboxnetctl 0660
```

Impresión con CUPS:

```bash
pkg install cups foomatic-filters
pw groupmod cups -m root,user
```

```
# /etc/rc.conf
lpd_enable="NO"
cupsd_enable="YES"
```

Montar unidades USB:

```bash
pkg install thunar-vfs fusefs-libs fusefs-ntfs fusefs-ext4fuse
pw groupmod operator -m user
pw groupmod wheel -m user
```

```
# /boot/loader.conf
fuse_load="YES"

# /etc/fstab
proc  /proc    procfs  rw 0 0
fdesc /dev/fd  fdescfs rw 0 0

# /etc/sysctl.conf
vfs.usermount=1

# /etc/devfs.conf
perm /dev/cd0 0666
perm /dev/da0 0666
perm /dev/pass0 0666
perm /dev/xpt0 0666

# /etc/devfs.rules
[devfsrules_common=7]
add path 'da[0-9]*' mode 666
add path 'cd[0-9]*' mode 666
add path 'usb/*' mode 666

# /etc/rc.conf
devfs_system_ruleset="devfsrules_common"
```

El resto de las aplicaciones:

```bash
pkg install vlc libreoffice xarchiver rar unrar p7zip filezilla epdfview gimp xfburn ristretto gtk-murrine-engine
```

¡Disfruten FreeBSD!

</div>
