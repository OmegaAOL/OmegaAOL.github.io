---
layout: default
title: More Pages
name_html: more.html
description: 'A few more pages from the website of Sam Winters.'
---

{% capture text %}
# More Pages

{% for item in site.data.more %}
### [{{ item.title }}]({{ item.url }})

{{ item.about }}
{% endfor %}
{% endcapture %}
{% include box.html title="More pages" %}
