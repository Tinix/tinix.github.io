---
layout: post
title: "alsamixer: snd_ctl_open failed"
title_es: "alsamixer: falla snd_ctl_open"
date: '2008-12-28 12:00:00 -0300'
categories: linux
tags: [linux, debian, alsa, sysadmin]
image: /images/debian-logo.png
bilingual: true
weblog: true
comments: true
---

<div data-i18n="en" markdown="1">

I reinstalled Debian Lenny, added my user, and the sound was gone. `alsamixer` answered:

```text
alsamixer: function snd_ctl_open failed for default: No such file or directory
```

I checked that the sound modules were loaded:

```bash
sudo lsmod | grep snd
```

Then I ran `alsaconf`, which detected my sound card. Still no sound for my user. But as root, Amarok played. So it was a permissions problem: my user was not in the `audio` group.

```bash
sudo adduser tinix audio
```

Sound is ready now!

</div>
<div data-i18n="es" markdown="1">

Reinstalé Debian Lenny, agregué mi usuario y me quedé sin sonido. `alsamixer` respondía:

```text
alsamixer: function snd_ctl_open failed for default: No such file or directory
```

Revisé que los módulos de sonido estuvieran cargados:

```bash
sudo lsmod | grep snd
```

Después corrí `alsaconf`, que detectó mi placa. Seguía sin sonido con mi usuario. Pero como root, Amarok sonaba. Entonces era un problema de permisos: mi usuario no estaba en el grupo `audio`.

```bash
sudo adduser tinix audio
```

¡Ya tengo sonido!

</div>
