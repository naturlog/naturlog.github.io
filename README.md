# Luke Neville

Static port of [Luke Neville's Google Site](https://sites.google.com/view/lukeneville/home). The four HTML pages share the stylesheet and navigation script in `assets/`. The photographs, figures, animation, and Lato fonts are included. Paper and notes links point to their original destinations.

## Preview

Run `python3 -m http.server 8000` from this directory, then open <http://localhost:8000>. Serving the site over HTTP lets the search box index all four pages.

## Publish to GitHub Pages

1. Create a GitHub repository and put the contents of this directory, including `.nojekyll`, at the root of its `main` branch. A repository named `USERNAME.github.io` publishes at the account's Pages root. Any other repository name publishes under that name.
2. Open **Settings → Pages** and select **Deploy from a branch**.
3. Select **main** and **/ (root)**, then save. The Pages settings show the public URL after deployment.

[GitHub Pages publishing documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
