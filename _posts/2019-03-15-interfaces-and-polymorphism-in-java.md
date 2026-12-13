---
layout: post
title: 'Interfaces and polymorphism in Java'
title_es: 'Interfaces y polimorfismo en Java'
date: '2019-03-15 12:00:00 -0300'
categories: java
tags: [java, oop]
image: /images/java-logo.png
excerpt: "One of the first ideas I practised in plain Java: one interface, many behaviours."
bilingual: true
retro: true
comments: true
---

<div data-i18n="en" markdown="1">

One of the first ideas I practised in plain Java was polymorphism: one interface, and each class answers in its own way. A short example, written again for this post:

```java
public class Main {
    interface Employee {
        String describe();
    }

    static class Developer implements Employee {
        public String describe() {
            return "I write code";
        }
    }

    static class SysAdmin implements Employee {
        public String describe() {
            return "I keep the servers running";
        }
    }

    public static void main(String[] args) {
        Employee[] team = { new Developer(), new SysAdmin() };
        for (Employee e : team) {
            System.out.println(e.describe());
        }
    }
}
```

It prints:

```text
I write code
I keep the servers running
```

The loop does not care which class it has in front of it. It only knows it is an `Employee`.

</div>
<div data-i18n="es" markdown="1">

Una de las primeras ideas que practiqué en Java puro fue el polimorfismo: una interfaz, y cada clase responde a su manera. Un ejemplo corto, escrito de nuevo para este post:

```java
public class Main {
    interface Employee {
        String describe();
    }

    static class Developer implements Employee {
        public String describe() {
            return "I write code";
        }
    }

    static class SysAdmin implements Employee {
        public String describe() {
            return "I keep the servers running";
        }
    }

    public static void main(String[] args) {
        Employee[] team = { new Developer(), new SysAdmin() };
        for (Employee e : team) {
            System.out.println(e.describe());
        }
    }
}
```

Muestra:

```text
I write code
I keep the servers running
```

Al bucle no le importa qué clase tiene enfrente. Solo sabe que es un `Employee`.

</div>
