# Andrew S. Chen — Engineering Portfolio

A plain static website: hand-editable HTML files and one stylesheet. There is no JavaScript, no build step and nothing to install.

## Files

```
index.html            Home: portfolios, all projects, experience, education, skills
portfolios/*.html     One page per portfolio (embedded, software, ai, research)
projects/*.html       One page per project
styles.css            All styles (dark mode follows the visitor's system setting)
assets/img/           Images
```

## Editing

Open the HTML file and change the text directly.

- **Project page** (`projects/<name>.html`): the title is the `<h1>`. Under it are an optional image (`<div class="media"><img …></div>`), a lead paragraph (`<p class="lead">`) and then ordinary `<p>` paragraphs. To add an image anywhere, put in another `<div class="media"><img src="../assets/img/your-image.jpg" alt="Describe it"></div>`.
- **Project card** (on `index.html` and the portfolio pages): each card is an `<article class="tile card-link">` block with a picture, title link and one-paragraph description. If you change a project's title or description, update its card in `index.html` and in every portfolio page that lists it.
- **New project:** copy an existing file in `projects/`, edit it, then copy a card into `index.html` (All projects) and into the portfolio pages it belongs to. Also update the previous/next links at the bottom of the neighboring project pages.
- **Images:** add them to `assets/img/`. For diagrams or charts that shouldn't be cropped, add `class="contain"` to the `<img>`.
- **Cards without a picture** show a patterned panel: `<div class="cover" aria-hidden="true"><span>Organization</span></div>`. Swap it for `<div class="thumb"><img src="…" alt="…"></div>` once you have a photo.

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

## Deploy on GitHub Pages

Go to Settings → Pages, choose "Deploy from a branch", and pick the branch and `/ (root)`.
