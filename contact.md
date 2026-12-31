---
layout: default
title: Contact
name_html: contact.html
description: 'The website of Sam Winters (OmegaAOL), with Wikipedia editing, Skymu, retro Windows software and much more besides.'
table1:
- label: Bug in a program
  text: Please open an issue on the project's repository over on [GitHub](https://github.com/OmegaAOL).
- label: Skymu enquiries
  text: <contact@skymu.app> (this reaches the Skymu project as a whole)
- label: Skymu chat
  text: '[Come and join the Discord server](https://discord.com/invite/kKpeKrzWbr)'
- label: Skymu news
  text: '[r/skymu](https://www.reddit.com/r/skymu)'
- label: Wikipedia matters
  text: '[My talk page](https://en.wikipedia.org/wiki/User_talk:OmegaAOL)'
---

{% capture text %}
# Contact

Here are the best ways to get in touch with me. Picking the right one will get you an answer much sooner!

{% include facts.html rows=page.table1 %}
{% endcapture %}
{% include box.html title="Contact" %}

{% capture text %}
If you are reporting a bug, please be sure to include:

- which program, and which version of it, you are using
- your version of Windows
- what you did, what you expected to happen and what happened instead

Additionally, never send passwords or account tokens, whether that be in an email, an issue or a screenshot.
{% endcapture %}
{% include box.html title="Before you write" %}
