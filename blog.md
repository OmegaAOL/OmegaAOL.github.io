---
layout: default
title: Blog
name_html: blog.html
description: The OmegaAOL blog.
---

{% capture text %}
# Blog

{% for post in site.posts %}
### [{{ post.title }}]({{ post.url | remove_first: "/" }})

{{ post.date | date: "%-d %B %Y" }}

{{ post.excerpt | strip_html | strip }}
{% else %}
No posts yet.
{% endfor %}
{% endcapture %}
{% include box.html title="Blog" %}
