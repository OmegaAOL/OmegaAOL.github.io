---
layout: default
title: Home
name_html: index.html
description: 'The website of OmegaAOL: Wikipedia editing, Skymu, retro Windows software and more.'
---

{% capture text %}
# Welcome to my website!

Hello, and thanks for stopping by. I'm Omega, also known as OmegaAOL. This is where I keep information about what I work on: a good deal of Wikipedia editing, a messaging client, a few Windows programs and some browser theming.

Much of what I do has something to do with older software. I enjoy the interfaces of the XP, Vista and Windows 7 years, with their gloss, gradients and obvious buttons, and I like getting modern services to work inside them. Where I can, I try to keep old machines useful too.

Use the tabs above or the menu on the left to look around. The [Wikipedia](wikipedia.html) page covers my editing, the [Projects](projects.html) page has the details and download links, and [About Me](about.html) says more about what I do.
{% endcapture %}
{% include box.html title="Welcome" %}

{% capture text %}
I have been editing Wikipedia since 2020, with more than 2,300 edits. I copyedit, write and source articles, review Good Article nominations and draw graphics.

- **[TI-84 Plus series](https://en.wikipedia.org/wiki/TI-84_Plus_series)**: I wrote around 90% of it and got it to Good Article status.
- **Reviews**: from underwater diving to a town in North Dakota.
- **Guild of Copy Editors**: member since November 2025.

**[More about my Wikipedia work »](wikipedia.html)**
{% endcapture %}
{% include box.html title="Featured: Wikipedia" %}

{% capture text %}
[Skymu](https://www.skymu.app) is an open-source messaging client styled after classic Skype. It is the biggest thing I work on, and I am one of its three founders, along with W.O.L.F and PatrickTBP.

Instead of being tied to one network, Skymu uses plugins. It currently supports:

- Discord
- Matrix
- Tox
- MSNP11
- Chat Completions

It also has voice and video calls, server and channel browsing, multiple accounts, notifications, localization, Skype-era themes and a Skype-compatible SQLite database.

My share of the work includes the base application, the Skype 4, 5 and 6 interfaces, the Yggdrasil plugin API, the website, the wiki and the subreddit. If you would like to help, a pull request is always welcome.
{% endcapture %}
{% include box.html title="Featured project: Skymu" %}

{% capture text %}
### [Aeromu](projects.html#aeromu)

A fork of Aerochat that looks like Windows Live Messenger 2009 and runs on Skymu's plugin backend. It is in alpha and still very buggy.

### [camera101](projects.html#camera101)

A small program that takes pictures with your webcam, and nothing more. Runs on Windows XP through 11.

### [OpenSSL for Windows 98](projects.html#openssl)

Builds of OpenSSL that run on an unmodified Windows 98 machine, for anyone who needs HTTPS on one.
{% endcapture %}
{% include box.html title="Other things to see" %}
