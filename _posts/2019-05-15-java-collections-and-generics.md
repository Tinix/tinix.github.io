---
layout: post
title: 'Java collections and generics'
title_es: 'Colecciones y genéricos en Java'
date: '2019-05-15 12:00:00 -0300'
categories: java
tags: [java, collections, generics]
image: /images/java-logo.png
excerpt: "Lists, maps and a generic method: the everyday tools."
bilingual: true
retro: true
comments: true
---

<div data-i18n="en" markdown="1">

After the basics of objects came collections and generics, the tools I used every day. A short example, written again for this post:

```java
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class Main {
    static <T> void printAll(List<T> items) {
        for (T item : items) {
            System.out.println(item);
        }
    }

    public static void main(String[] args) {
        List<String> systems = new ArrayList<>();
        systems.add("Debian");
        systems.add("FreeBSD");
        printAll(systems);

        Map<String, Integer> since = new HashMap<>();
        since.put("Linux", 1998);
        since.put("Java", 2019);
        System.out.println("Java since " + since.get("Java"));
    }
}
```

It prints:

```text
Debian
FreeBSD
Java since 2019
```

With generics the compiler checks the types, so a mistake shows up before the program runs.

</div>
<div data-i18n="es" markdown="1">

Después de la base de objetos vinieron las colecciones y los genéricos, las herramientas de todos los días. Un ejemplo corto, escrito de nuevo para este post:

```java
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class Main {
    static <T> void printAll(List<T> items) {
        for (T item : items) {
            System.out.println(item);
        }
    }

    public static void main(String[] args) {
        List<String> systems = new ArrayList<>();
        systems.add("Debian");
        systems.add("FreeBSD");
        printAll(systems);

        Map<String, Integer> since = new HashMap<>();
        since.put("Linux", 1998);
        since.put("Java", 2019);
        System.out.println("Java since " + since.get("Java"));
    }
}
```

Muestra:

```text
Debian
FreeBSD
Java since 2019
```

Con los genéricos el compilador revisa los tipos, así que un error aparece antes de correr el programa.

</div>
