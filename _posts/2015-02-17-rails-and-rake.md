---
layout: post
title: 'Rails and Rake'
title_es: 'Rails y Rake'
date: '2015-02-17 13:29:05 -0300'
categories: ruby
tags: [ruby, rails, rake]
archive: true
comments: true
bilingual: true
---

<div data-i18n="en" markdown="1">

Rake is a utility similar to `make` in Unix: you can say it is the make of Ruby. Rails defines a number of tasks to help you. These are the ones I use most:

| Task | What it does |
|---|---|
| `rake db:migrate` | Run the migrations in `db/migrate` (`VERSION=x` for a target) |
| `rake db:schema:load` | Load `db/schema.rb` into the database |
| `rake db:schema:dump` | Create a portable `db/schema.rb` |
| `rake db:fixtures:load` | Load fixtures (`FIXTURES=x,y` for some) |
| `rake db:test:prepare` | Prepare the test database |
| `rake test` | Run all unit and functional tests |
| `rake stats` | Code statistics for the application |
| `rake log:clear` | Truncate the log files |
| `rake tmp:clear` | Clear sessions, cache and sockets in `tmp/` |

Since Rails 5 you can run them with `bin/rails` too.

</div>
<div data-i18n="es" markdown="1">

Rake es una utilidad parecida a `make` de Unix: se puede decir que es el make de Ruby. Rails define varias tareas que ayudan. Estas son las que más uso:

| Tarea | Qué hace |
|---|---|
| `rake db:migrate` | Ejecuta las migraciones de `db/migrate` (`VERSION=x` para una versión) |
| `rake db:schema:load` | Carga `db/schema.rb` en la base de datos |
| `rake db:schema:dump` | Genera un `db/schema.rb` portable |
| `rake db:fixtures:load` | Carga los fixtures (`FIXTURES=x,y` para algunos) |
| `rake db:test:prepare` | Prepara la base de datos de test |
| `rake test` | Corre todos los tests unitarios y funcionales |
| `rake stats` | Estadísticas del código de la aplicación |
| `rake log:clear` | Vacía los archivos de log |
| `rake tmp:clear` | Limpia sesiones, caché y sockets de `tmp/` |

Desde Rails 5 también se pueden ejecutar con `bin/rails`.

</div>
