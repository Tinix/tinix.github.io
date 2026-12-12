---
layout: post
title: 'Configure WEBrick on port 80 in Ruby on Rails'
title_es: 'Configurar WEBrick en el puerto 80 en Ruby on Rails'
date: '2007-11-30 17:42:56 -0300'
categories: ruby
tags: [ruby, rails]
archive: true
comments: true
bilingual: true
---

<div data-i18n="en" markdown="1">

WEBrick is the default server in Ruby on Rails, and it listens on port 3000. A few minutes ago I was looking for the way to start it on port 80 instead, so I leave it here:

```bash
sudo ruby script/server -p 80
```

Ports below 1024 need root. On current Rails versions the command is `bin/rails server -p 3000`, usually behind a reverse proxy.

</div>
<div data-i18n="es" markdown="1">

WEBrick es el servidor por defecto de Ruby on Rails y escucha en el puerto 3000. Hace unos minutos buscaba la forma de levantarlo en el puerto 80, así que la dejo acá:

```bash
sudo ruby script/server -p 80
```

Los puertos por debajo del 1024 requieren root. En las versiones actuales de Rails el comando es `bin/rails server -p 3000`, normalmente detrás de un proxy inverso.

</div>
