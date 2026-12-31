---
layout: default
title: About Me
name_html: about.html
description: 'The website of Sam Winters (OmegaAOL), with Wikipedia editing, Skymu, retro Windows software and much more besides.'
table1:
- label: Languages and markup
  text: C#, HTML, CSS
- label: Desktop
  text: Windows Forms, DirectShow, Visual Studio
- label: Other
  text: Interface design, website building, copyediting, graphics for Wikipedia
---

{% capture text %}
# About Me

I'm Sam Winters, though you may know me as Omega, or OmegaAOL. I edit Wikipedia, write software, design interfaces and build websites.

What ties most of this together is a soft spot for the way that software used to look and behave. In my view, a program should be clear about what is clickable, it should not waste your memory, and it certainly should not stop working just because your computer is a few years old.

### Wikipedia

I have been an editor since 2020. I am a member of the Guild of Copy Editors, I review Good Article nominations, and I brought [TI-84 Plus series](https://en.wikipedia.org/wiki/TI-84_Plus_series) to Good Article status. You can read more about all of this on my [Wikipedia page](wikipedia.html).

### What I work on

Most of my attention goes to [Skymu](https://www.skymu.app), which I co-founded. Alongside it, I maintain some smaller projects for Windows, and I have also written themes for Firefox and patches for older Android apps.

### How I like to build

- **Native and lightweight.** camera101, for example, uses C# WinForms and DirectShow, with no extra UI toolkit whatsoever.
- **Backwards compatible.** The Skymu website supports Internet Explorer 5.5, and this one is built to do so too.
- **Open.** Much of my code is public, so you are free to read it, build it and improve it.

### Skills and tools

{% include facts.html rows=page.table1 %}
{% endcapture %}
{% include box.html title="About me" %}

{% capture text %}
Some of my earlier work is still online. This includes DigIt, an open-source video website for homebrewed content, and Semschem, a mock-up website for a fictional chemistry company. My first Firefox 3 theme is also kept as a historical archive; it does not reflect what I can do now, but people on old browsers may still find it handy.

[Browse all of my repositories](https://github.com/OmegaAOL?tab=repositories).
{% endcapture %}
{% include box.html title="A little history" %}
