---
layout: default
title: More Pages
name_html: more.html
description: More pages on the OmegaAOL website.
---

{% capture text %}
# More Pages

{% for item in site.data.more %}
### [{{ item.title }}]({{ item.url }})

{{ item.about }}
{% endfor %}
{% endcapture %}
{% include box.html title="More pages" %}
