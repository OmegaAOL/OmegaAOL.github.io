---
layout: default
title: Blog
name_html: blog.html
description: 'The blog of Sam Winters (OmegaAOL).'
---

{% capture text %}
# Blog

{% for post in site.posts %}
### [{{ post.title }}]({{ post.url | remove_first: "/" }})

{{ post.date | date: "%-d %B %Y" }}

{{ post.excerpt | strip_html | strip }}
{% else %}
I haven't posted anything yet, but keep your eyes peeled!
{% endfor %}
{% endcapture %}
{% include box.html title="Blog" %}
