---
layout: post
title: "Silly idea to make a bad Python editor"
title_es: "Una idea tonta: hacer un mal editor en Python"
date: '2007-10-26 17:22:20 -0300'
categories: python
tags: [python, wxpython, editor]
image: /images/python-logo.png
bilingual: true
advogato: "https://web.archive.org/web/20170628064357/http://www.advogato.org/person/tinixtech/"
comments: true
---

<div data-i18n="en" markdown="1">

The idea was to make a simple text editor in wxPython with some normal functions, and window resizing.

Some code:

```python
#!/usr/bin/env python
# -*- coding: iso-8859-1 -*-

import wx

class MainWindow(wx.Frame):

    def __init__(self, parent = None, id = -1, title = "Editor Python"):
        wx.Frame.__init__(self, parent, id, title, size = (400,200),
                          style = wx.DEFAULT_FRAME_STYLE | wx.NO_FULL_REPAINT_ON_RESIZE)

        self.control = wx.TextCtrl(self, -1, style = wx.TE_MULTILINE)

        self.CreateStatusBar()

        filemenu = wx.Menu()

        menuitem = filemenu.Append(-1, "&About", "About Bad Python Editor")
        self.Bind(wx.EVT_MENU, self.OnAbout, menuitem)
        filemenu.AppendSeparator()

        menuitem = filemenu.Append(-1, "E&xit", "Terminate the program")
        self.Bind(wx.EVT_MENU, self.OnExit, menuitem)

        menubar = wx.MenuBar()
        menubar.Append(filemenu,"&File")
        self.SetMenuBar(menubar)

        self.Show(True)
```

A part more to complete. I want to do some more functions. See you in the next post.

*Note from 2026:* `OnAbout`, `OnExit` and the start of the application are not in the original post. To run it, this is what is missing (the two methods go inside the class):

```python
def OnAbout(self, event):
    wx.MessageBox("Bad Python Editor", "About")

def OnExit(self, event):
    self.Close(True)

app = wx.App()
MainWindow()
app.MainLoop()
```

</div>
<div data-i18n="es" markdown="1">

La idea era hacer un editor de texto simple en wxPython, con algunas funciones normales y que se pudiera redimensionar la ventana.

Algo de código:

```python
#!/usr/bin/env python
# -*- coding: iso-8859-1 -*-

import wx

class MainWindow(wx.Frame):

    def __init__(self, parent = None, id = -1, title = "Editor Python"):
        wx.Frame.__init__(self, parent, id, title, size = (400,200),
                          style = wx.DEFAULT_FRAME_STYLE | wx.NO_FULL_REPAINT_ON_RESIZE)

        self.control = wx.TextCtrl(self, -1, style = wx.TE_MULTILINE)

        self.CreateStatusBar()

        filemenu = wx.Menu()

        menuitem = filemenu.Append(-1, "&About", "About Bad Python Editor")
        self.Bind(wx.EVT_MENU, self.OnAbout, menuitem)
        filemenu.AppendSeparator()

        menuitem = filemenu.Append(-1, "E&xit", "Terminate the program")
        self.Bind(wx.EVT_MENU, self.OnExit, menuitem)

        menubar = wx.MenuBar()
        menubar.Append(filemenu,"&File")
        self.SetMenuBar(menubar)

        self.Show(True)
```

Falta una parte para completarlo. Quiero agregarle algunas funciones más. Nos vemos en el próximo post.

*Nota de 2026:* `OnAbout`, `OnExit` y el arranque de la aplicación no están en la publicación original. Para que corra falta esto (los dos métodos van dentro de la clase):

```python
def OnAbout(self, event):
    wx.MessageBox("Bad Python Editor", "About")

def OnExit(self, event):
    self.Close(True)

app = wx.App()
MainWindow()
app.MainLoop()
```

</div>
