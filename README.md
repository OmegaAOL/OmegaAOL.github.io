# Editing this site

GitHub Pages builds it with Jekyll. Edit a file, push, and wait a few minutes.

| To change | Edit |
| --- | --- |
| Blog posts | add a file to `_posts/` (see `_drafts/example-post.md`) |
| Page text | the `.md` file with the page's name |
| Flirb client list | `_data/flirb.yml` |
| Patched apps list | `_data/patched.yml` |
| Tabs | `_data/nav.yml` |
| Sidebar links | `_data/sidebar.yml` and `_data/more.yml` |
| Banner and page frame | `_layouts/default.html` |
| Right-hand column | `_includes/right.html` |

A box on a page is Markdown between `{% capture text %}` and `{% endcapture %}`,
followed by the `{% include box.html %}` line that gives it a title.

APK files go in the `patched/` folder.

To preview on your own computer (with Jekyll installed): `jekyll serve`
