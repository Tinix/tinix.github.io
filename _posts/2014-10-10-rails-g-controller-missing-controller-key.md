---
layout: post
title: 'Rails 4.1.5: rails g controller fails with a missing controller key'
title_es: 'Rails 4.1.5: rails g controller falla porque falta el controller'
date: '2014-10-10 16:16:46 -0300'
categories: ruby
tags: [ruby, rails]
archive: true
comments: true
bilingual: true
---

<div data-i18n="en" markdown="1">

Running `rails g controller` on Rails 4.1.5 fails while loading the application, with a long backtrace that ends in the routing mapper:

```
activesupport-4.1.5/lib/active_support/dependencies.rb:247:in `require': cannot load such file (LoadError)
  from actionpack-4.1.5/lib/action_dispatch/routing/mapper.rb:9
  from actionpack-4.1.5/lib/action_dispatch/routing/route_set.rb:333:in `eval_block'
  from railties-4.1.5/lib/rails/application/routes_reloader.rb:35
  from config/environment.rb:5
```

The cause is a route definition in `config/routes.rb` without its controller. Every route needs one, for example:

```ruby
get 'welcome', to: 'pages#welcome'
```

</div>
<div data-i18n="es" markdown="1">

Al ejecutar `rails g controller` en Rails 4.1.5, la aplicación falla al cargar, con un backtrace largo que termina en el mapper de rutas:

```
activesupport-4.1.5/lib/active_support/dependencies.rb:247:in `require': cannot load such file (LoadError)
  from actionpack-4.1.5/lib/action_dispatch/routing/mapper.rb:9
  from actionpack-4.1.5/lib/action_dispatch/routing/route_set.rb:333:in `eval_block'
  from railties-4.1.5/lib/rails/application/routes_reloader.rb:35
  from config/environment.rb:5
```

La causa es una definición en `config/routes.rb` sin su controlador. Toda ruta necesita uno, por ejemplo:

```ruby
get 'welcome', to: 'pages#welcome'
```

</div>
