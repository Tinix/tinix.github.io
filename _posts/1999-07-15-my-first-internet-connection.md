---
layout: post
title: '1999: my first Internet connection with SuSE Linux'
title_es: '1999: mi primera conexión a Internet con SuSE Linux'
date: '1999-07-15 12:00:00 -0300'
categories: linux
tags: [linux, suse, kde, dialup, modem]
excerpt: "In 1999 I got a SuSE Linux box set in downtown Córdoba and connected to the Internet for the first time."
bilingual: true
retro: true
comments: true
---

<div data-i18n="en" markdown="1">

In 1999 I got hold of **SuSE Linux**, manuals and all, in downtown Córdoba. I had started with Linux the year before.

I managed to install **KDE**, and with it I connected to the Internet for the first time.

Back then we had **dial-up** modems, the ones that made those noises. And it was not just typing a user and a password: I had to edit files under `/etc`, write a script, and then set up the modem. It took me a lot of work.

The configuration looked something like this (an example rebuilt today, with made-up data):

```sh
# 1. The modem was on the second serial port (COM2)
ln -sf /dev/ttyS1 /dev/modem
setserial -a /dev/ttyS1
```

```ini
# 2. /etc/resolv.conf : the provider's DNS servers
nameserver 192.0.2.1
nameserver 192.0.2.2
```

```ini
# 3. /etc/ppp/options
lock
modem
crtscts
defaultroute
noipdefault
noauth
```

```ini
# 4. /etc/ppp/pap-secrets : user, server, password
"my_user"   *   "my_password"
```

```sh
# 5. /etc/ppp/chat-isp : the talk with the modem
ABORT   'BUSY'
ABORT   'NO CARRIER'
ABORT   'NO DIALTONE'
TIMEOUT 60
''      ATZ
OK      ATDT5550000
CONNECT ''
```

```sh
#!/bin/sh
# 6. /etc/ppp/ppp-on : dial and connect
ISP_USER="my_user"
exec /usr/sbin/pppd /dev/modem 115200 \
  user "$ISP_USER" \
  connect "/usr/sbin/chat -v -f /etc/ppp/chat-isp"
```

```sh
# 7. Connect, and watch what happens
chmod +x /etc/ppp/ppp-on
/etc/ppp/ppp-on
tail -f /var/log/messages
ifconfig ppp0
```

Then you listened to the modem, and waited.

</div>
<div data-i18n="es" markdown="1">

En 1999 conseguí **SuSE Linux**, con los manuales y todo, en el centro de Córdoba. Había empezado con Linux el año anterior.

Pude instalar **KDE**, y con eso me conecté a Internet por primera vez.

En ese tiempo teníamos los módems **dial-up**, esos que hacían ruiditos. Y no era solamente poner usuario y contraseña: había que editar archivos en `/etc`, armar un script y después configurar el módem. Me costó muchísimo.

La configuración era algo así (un ejemplo rearmado hoy, con datos inventados):

```sh
# 1. The modem was on the second serial port (COM2)
ln -sf /dev/ttyS1 /dev/modem
setserial -a /dev/ttyS1
```

```ini
# 2. /etc/resolv.conf : the provider's DNS servers
nameserver 192.0.2.1
nameserver 192.0.2.2
```

```ini
# 3. /etc/ppp/options
lock
modem
crtscts
defaultroute
noipdefault
noauth
```

```ini
# 4. /etc/ppp/pap-secrets : user, server, password
"my_user"   *   "my_password"
```

```sh
# 5. /etc/ppp/chat-isp : the talk with the modem
ABORT   'BUSY'
ABORT   'NO CARRIER'
ABORT   'NO DIALTONE'
TIMEOUT 60
''      ATZ
OK      ATDT5550000
CONNECT ''
```

```sh
#!/bin/sh
# 6. /etc/ppp/ppp-on : dial and connect
ISP_USER="my_user"
exec /usr/sbin/pppd /dev/modem 115200 \
  user "$ISP_USER" \
  connect "/usr/sbin/chat -v -f /etc/ppp/chat-isp"
```

```sh
# 7. Connect, and watch what happens
chmod +x /etc/ppp/ppp-on
/etc/ppp/ppp-on
tail -f /var/log/messages
ifconfig ppp0
```

Después escuchabas el módem y esperabas.

</div>
