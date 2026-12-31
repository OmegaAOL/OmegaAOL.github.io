---
layout: default
title: Contact
name_html: contact.html
description: 'The website of OmegaAOL: Wikipedia editing, Skymu, retro Windows software and more.'
table1:
- label: Bug in a program
  text: Open an issue on the project's repository at [GitHub](https://github.com/OmegaAOL).
- label: Skymu enquiries
  text: <contact@skymu.app> (reaches the Skymu project)
- label: Skymu chat
  text: '[Join the Discord server](https://discord.com/invite/kKpeKrzWbr)'
- label: Skymu news
  text: '[r/skymu](https://www.reddit.com/r/skymu)'
- label: Wikipedia matters
  text: '[My talk page](https://en.wikipedia.org/wiki/User_talk:OmegaAOL)'
---

{% capture text %}
# Contact

Here are the best ways to get in touch. Picking the right one will get you an answer sooner.

{% include facts.html rows=page.table1 %}
{% endcapture %}
{% include box.html title="Contact" %}

{% capture text %}
If you are reporting a bug, please include:

- which program and version you are using
- your version of Windows
- what you did, what you expected and what happened instead

Never send passwords or account tokens, whether in an email, an issue or a screenshot.
{% endcapture %}
{% include box.html title="Before you write" %}
