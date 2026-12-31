---
layout: default
title: Windows 95 Keys
name_html: win95.html
parent: more.html
parent_title: More Pages
description: Test and generate Windows 95 era product keys.
script: win95.js
---

{% capture text %}
# Windows 95 Security Is Shit

The Windows 95 product key system (and all Microsoft product keys from 95-97?) use the same crappy algorithm for determining if a key is valid. It is incredibly basic and represents a glaring flaw in Micro$ofts security. For example the key 111-1111111 works on all Micro$oft software from the era. Generate and test keys here. Lol

Enter a product key in either retail or OEM format to test it against the impressively bad Microsoft "top security" algorithm. Divisible by 7. Really great security measure for your main product.

<div class="keytool">
<p><label for="productKey" id="infoLabel">Enter a product key, or view a generated one:</label></p>
<p><input type="text" id="productKey" size="34" title="e.g. 123-4567890 or 12395-OEM-1234567-12345"></p>
<p><input type="button" id="validate" value="Validate"> <input type="button" id="retail" value="Generate Retail"> <input type="button" id="oem" value="Generate OEM"></p>
<p>Formats: 123-4567890 or 12395-OEM-1234567-12345</p>
</div>

<noscript><p><b>This tool needs JavaScript.</b></p></noscript>
{% endcapture %}
{% include box.html title="Product key tester" %}
