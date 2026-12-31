---
layout: default
title: Projects
name_html: projects.html
description: 'The website of Sam Winters (OmegaAOL), with Wikipedia editing, Skymu, retro Windows software and much more besides.'
---

{% capture text %}
# Projects

Here is what I have made, or had a large hand in making. Each entry links to either the website or the source code. Please do read the notes on each one before installing, especially for anything marked as alpha or old!
{% endcapture %}
{% include box.html title="Projects" %}

{% capture text %}
<a class="plain" href="img/skymu-light.jpg"><img alt="Skymu placing a call, light theme" class="shot light-only" src="img/skymu-light.jpg"></a>

<img alt="Skymu placing a call, dark theme" class="shot dark-only" src="img/skymu-dark.jpg">

Skymu is a multi-protocol messenger in the style of classic Skype. Plugins connect it to Discord, Matrix, Tox, MSNP11 and Chat Completions, which means that the familiar interface can be used with services that people are actually on today.

I am one of its co-founders, and I work on the base application, the Skype 4, 5 and 6 interfaces and the website.

### Yggdrasil

Yggdrasil is the plugin backend that does the talking to each network. It is my own separate library, licensed under Apache 2.0, so other programs are able to use it too.

**Links:** [Website](https://www.skymu.app) \| [Features](https://www.skymu.app/features) \| [Source code](https://github.com/TheSkymuTeam)
{% endcapture %}
{% include box.html title="Skymu" id="skymu" %}

{% capture text %}
Aeromu is a custom multi-protocol client that resembles Windows Live Messenger 2009. I forked it from Aerochat (by nullptr, kawapure and contributors), mainly in order to replace its Discord library with the Yggdrasil backend.

**Status:** alpha, and very buggy. Please avoid password login for now. Building it requires Visual Studio 2019 or newer.

**Links:** [Source code](https://github.com/OmegaAOL/Aeromu) \| [Downloads](https://github.com/TheSkymuTeam/Aeromu/releases)
{% endcapture %}
{% include box.html title="Aeromu" id="aeromu" %}

{% capture text %}
Cerulean is my open-source Bluesky client. It is written in C# on .NET Framework 2.0, with a fully native WinForms interface, and it has recently made it out of beta!

- Runs on Windows 98 and up, as well as on Mac OS and Linux through WINE
- Tabbed feeds, posting, Reddit-style threads, profiles and notifications
- Works with custom PDSes
- Licensed under the GPLv3

**Note:** on Windows 9x and NT 4, your saved login is only weakly protected, so please use an app password on those.

**Links:** [Source code](https://github.com/OmegaAOL/cerulean)
{% endcapture %}
{% include box.html title="Cerulean" id="cerulean" %}

{% capture text %}
<img class="strip" src="img/diggbar.png" alt="The Digg Toolbar above a news article, showing the Digg count and headline">

The new Digg Toolbar is the first, and so far, only third-party utility available for the new Digg platform. It displays a Digg post in a collapsible toolbar on top of its corresponding news article. It is superior in both design and functionality to the old toolbar.

**Status:** this Firefox add-on was built for the Digg beta, which has since shut down (in March 2026), so do not expect it to work now.

**Links:** [Firefox add-on](https://addons.mozilla.org/en-US/firefox/addon/digg-toolbar/)
{% endcapture %}
{% include box.html title="Diggbar" id="diggbar" %}

{% capture text %}
<img alt="camera101, a simple camera program" class="shot cam" src="img/camera101.jpg">

I made camera101 because I could not find a camera program for my Windows 7 machine that simply took pictures and nothing else. It does three things: switching cameras, taking a picture and viewing it. Your captures are saved to Pictures\camera101.

- Runs on everything from Windows XP to 11
- Uses about 17 MB of RAM with a camera stream active
- Native C# WinForms using DirectShow
- A clean, glossy dark theme
- No video recording or screenshots, since OBS and ShareX already do those better

**Links:** [Source code](https://github.com/OmegaAOL/camera101)
{% endcapture %}
{% include box.html title="camera101" id="camera101" %}

{% capture text %}
I looked all over for a prebuilt OpenSSL that would run on Windows 98, could not find one, and so I built my own. The package contains OpenSSL 1.0.2u and 1.0.2h, along with libraries and headers for linking to cURL or other programs.

It supports TLS 1.0, 1.1 and 1.2, however TLS 1.3 is not supported. SSL 3 is disabled.

**Warning:** OpenSSL 1.0.2 reached end of life in 2019, so do be careful about sending passwords through it.

**Links:** [Downloads and source](https://github.com/OmegaAOL/openssl-windows98) \| [cURL for Windows 98](https://github.com/OmegaAOL/curl-windows98)
{% endcapture %}
{% include box.html title="OpenSSL for Windows 98" id="openssl" %}

{% capture text %}
This is a theme that makes Firefox Quantum look like Firefox 3. The Proton version has been tested on both 115esr and 128esr, though 115esr is the one that you should use on Windows 7. It borrows heavily from Aris-t2's CustomCSSForFX.

It is kept here as an archive of work from some years ago.

**Links:** [Proton version (89 and up)](https://github.com/OmegaAOL/Firefox-3-Theme-NEW) \| [Photon version (57 to 88)](https://github.com/OmegaAOL/Firefox3Theme)
{% endcapture %}
{% include box.html title="Firefox 3 Theme" id="firefox" %}

{% capture text %}
These are unofficial patches which allow some older apps to still be used:

- Google Translate (2012)
- Google Translate, Holo theme (2013)
- BaconReader
- SeanMaps, a 2013 version of Google Maps that installs alongside a newer one
- 8sms, a fork of the Jelly Bean messaging app

**Links:** [Patched software page](patched.html)
{% endcapture %}
{% include box.html title="Patched Android apps" id="android" %}
