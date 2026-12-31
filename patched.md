---
layout: default
title: Patched Apps
name_html: patched.html
description: 'Patched Android software from Sam Winters (OmegaAOL).'
parent: more.html
parent_title: More Pages
wide: true
script: list.js
---

{% capture text %}
# Patched software for Android

For Android 14 and above, install with `adb install --bypass-low-target-sdk-block`.
{% endcapture %}
<div class="box"><h2>Patched software</h2><div class="in">
{{ text | markdownify }}
{% include list.html apps=site.data.patched fourth="Year" key="year" %}
</div></div>
