---
layout: post
title: '1999: my first Internet connection, over dial-up'
title_es: '1999: mi primera conexión a Internet, por dial-up'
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

Back then we had **dial-up** modems, the ones that made those noises. There was a script, I tinkered with it, and I got connected.

The configuration looked something like this (an example rebuilt today, with made-up data):

```ini
# /etc/wvdial.conf
[Dialer Defaults]
Modem = /dev/modem
Baud = 57600
Init1 = ATZ
Phone = XXXXXXX
Username = my_user
Password = my_password
```

Then you ran `wvdial`, listened to the modem, and waited.

</div>
<div data-i18n="es" markdown="1">

En 1999 conseguí **SuSE Linux**, con los manuales y todo, en el centro de Córdoba. Había empezado con Linux el año anterior.

Pude instalar **KDE**, y con eso me conecté a Internet por primera vez.

En ese tiempo teníamos los módems **dial-up**, esos que hacían ruiditos. Había un script, lo toqueteé y me pude conectar.

La configuración era algo así (un ejemplo rearmado hoy, con datos inventados):

```ini
# /etc/wvdial.conf
[Dialer Defaults]
Modem = /dev/modem
Baud = 57600
Init1 = ATZ
Phone = XXXXXXX
Username = my_user
Password = my_password
```

Después corrías `wvdial`, escuchabas el módem y esperabas.

</div>
