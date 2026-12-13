---
layout: post
title: "gem install twitter"
title_es: "gem install twitter"
date: '2009-03-06 12:00:00 -0300'
categories: ruby
tags: [ruby, rails, twitter, debian]
image: /images/ruby-logo.png
bilingual: true
weblog: true
comments: true
---

<div data-i18n="en" markdown="1">

The gem will not install. I am having trouble with an application I am building with Ruby on Rails and Twitter.

```text
debian:/home/tinix# gem install twitter
Building native extensions. This could take a while...
ERROR: Error installing twitter:
ERROR: Failed to build gem native extension.

/usr/bin/ruby1.8 extconf.rb install twitter
extconf.rb:1:in `require': no such file to load -- mkmf (LoadError)
from extconf.rb:1
```

*Note from 2026:* `mkmf` was missing because the Ruby headers were not installed. On Debian at that time that meant the `ruby1.8-dev` package.

</div>
<div data-i18n="es" markdown="1">

La gema no se quiere instalar. Estoy teniendo problemas con una aplicación que armo con Ruby on Rails y Twitter.

```text
debian:/home/tinix# gem install twitter
Building native extensions. This could take a while...
ERROR: Error installing twitter:
ERROR: Failed to build gem native extension.

/usr/bin/ruby1.8 extconf.rb install twitter
extconf.rb:1:in `require': no such file to load -- mkmf (LoadError)
from extconf.rb:1
```

*Nota de 2026:* faltaba `mkmf` porque no estaban instaladas las cabeceras de Ruby. En el Debian de esa época era el paquete `ruby1.8-dev`.

</div>
