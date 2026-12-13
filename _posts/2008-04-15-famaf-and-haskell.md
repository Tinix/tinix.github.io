---
layout: post
title: 'FaMAF and Haskell'
title_es: 'FaMAF y Haskell'
date: '2008-04-15 12:00:00 -0300'
categories: haskell
tags: [haskell, famaf, functional, datastructures, python, c]
excerpt: "In 2008 I started Computer Science at FaMAF, and we built a dictionary in Haskell."
bilingual: true
retro: true
comments: true
---

<div data-i18n="en" markdown="1">

In 2008 I started Computer Science at **FaMAF**, in Córdoba. There I programmed in C, Python and **Haskell**.

Haskell makes you think differently: you describe what something is, more than the steps to get it.

## A dictionary

One of the things we built there was a **dictionary**. This is a small version, written again for this post, using a binary search tree:

```haskell
data Dict k v
  = Empty
  | Node (Dict k v) k v (Dict k v)

insert :: Ord k => k -> v -> Dict k v -> Dict k v
insert k v Empty = Node Empty k v Empty
insert k v (Node left key value right)
  | k < key   = Node (insert k v left) key value right
  | k > key   = Node left key value (insert k v right)
  | otherwise = Node left key v right

find :: Ord k => k -> Dict k v -> Maybe v
find _ Empty = Nothing
find k (Node left key value right)
  | k < key   = find k left
  | k > key   = find k right
  | otherwise = Just value

toList :: Dict k v -> [(k, v)]
toList Empty = []
toList (Node left key value right) =
  toList left ++ [(key, value)] ++ toList right
```

Loading a few words and asking for one looks like this:

```text
> find "casa" dict
Just "house"
> toList dict
[("casa","house"),("libro","book"),("perro","dog")]
```

## Quicksort

And the classic example, which fits in a few lines:

```haskell
quicksort :: Ord a => [a] -> [a]
quicksort [] = []
quicksort (p:xs) =
  quicksort [x | x <- xs, x < p] ++ [p] ++ quicksort [x | x <- xs, x >= p]
```

</div>
<div data-i18n="es" markdown="1">

En 2008 entré a Ciencias de la Computación en **FaMAF**, en Córdoba. Ahí programé en C, Python y **Haskell**.

Haskell te hace pensar distinto: describís qué es algo, más que los pasos para conseguirlo.

## Un diccionario

Una de las cosas que armamos ahí fue un **diccionario**. Esta es una versión chica, escrita de nuevo para este post, con un árbol binario de búsqueda:

```haskell
data Dict k v
  = Empty
  | Node (Dict k v) k v (Dict k v)

insert :: Ord k => k -> v -> Dict k v -> Dict k v
insert k v Empty = Node Empty k v Empty
insert k v (Node left key value right)
  | k < key   = Node (insert k v left) key value right
  | k > key   = Node left key value (insert k v right)
  | otherwise = Node left key v right

find :: Ord k => k -> Dict k v -> Maybe v
find _ Empty = Nothing
find k (Node left key value right)
  | k < key   = find k left
  | k > key   = find k right
  | otherwise = Just value

toList :: Dict k v -> [(k, v)]
toList Empty = []
toList (Node left key value right) =
  toList left ++ [(key, value)] ++ toList right
```

Cargar unas palabras y consultar una se ve así:

```text
> find "casa" dict
Just "house"
> toList dict
[("casa","house"),("libro","book"),("perro","dog")]
```

## Quicksort

Y el ejemplo clásico, que entra en pocas líneas:

```haskell
quicksort :: Ord a => [a] -> [a]
quicksort [] = []
quicksort (p:xs) =
  quicksort [x | x <- xs, x < p] ++ [p] ++ quicksort [x | x <- xs, x >= p]
```

</div>
