---
layout: post
title: "HTML to plain text, part I"
title_es: "De HTML a texto plano, parte I"
date: '2008-10-03 12:00:00 -0300'
categories: ruby
tags: [ruby, programming]
image: /images/ruby-logo.png
bilingual: true
weblog: true
advogato: "https://web.archive.org/web/20170628064357/http://www.advogato.org/person/tinixtech/"
comments: true
---

<div data-i18n="en" markdown="1">

I thought of using the `open-uri` library, the easiest way to get the content of a web page:

```ruby
require 'open-uri'

example = open('http://www.ruby-lang.org/')
#=> #<File:/tmp/open-uri20081002-7271-1exa3en-0>
html = example.read
```

But `read` returns one whole string, and that is not what I want. I want plain text, so I have to do some work to return it in order.

</div>
<div data-i18n="es" markdown="1">

Pensé en usar la librería `open-uri`, la forma más fácil de obtener el contenido de una página:

```ruby
require 'open-uri'

example = open('http://www.ruby-lang.org/')
#=> #<File:/tmp/open-uri20081002-7271-1exa3en-0>
html = example.read
```

Pero `read` devuelve una sola cadena entera, y no es lo que quiero. Quiero texto plano, así que tengo que trabajar para devolverlo ordenado.

</div>
