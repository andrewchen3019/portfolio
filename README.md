# Andrew S. Chen — Engineering Portfolio

A static website version of my embedded systems portfolio. Plain HTML, CSS and JavaScript, so there is no build step.

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Viewing options

- **Detail switch:** pick **Summary** (one line and key numbers), **Detailed** (challenge, contribution, architecture, links) or **Deep dive** (adds the signal/data path, key components, design notes and gallery). The choice is saved in the browser, and it can be linked directly with `?detail=summary|detailed|deep`.
- **Filters:** Hardware / PCB, Firmware, Sensing, Edge AI, Systems research.
- **Project pages:** every project has its own page at `projects/<id>.html` (e.g. `projects/lockcube.html`). Each page has the full write-up, embedded video, an "at a glance" sidebar with links, a list of the other projects, and previous/next navigation. Old `index.html#project/<id>` links redirect there.
- Images open full-size when clicked. Dark mode follows the system setting, or use the toggle.

## Adding more detail

All content is in `js/projects.js`. Each project supports these optional fields, and any you leave empty are hidden:

| Field | Shown at | Purpose |
|---|---|---|
| `metrics` | Summary | Key numbers `{ value, label }` |
| `sections` | Detailed | Labeled paragraphs `{ label, text }` |
| `links` | Detailed | `{ label, url }` (code, reports, videos) |
| `signalChain` | Deep dive | Pipeline stages `{ stage, detail }` |
| `components` | Deep dive | Parts table `{ part, role }` |
| `deepDive` | Deep dive | Longer notes `{ heading, text }`, e.g. design decisions, challenges, test results, lessons learned |
| `gallery` | Deep dive | Extra images `{ src, alt, caption }` |
| `video` | Write-up | Embed URL (YouTube `/embed/...`) |

To add a project, copy an existing entry in `PROJECTS` and give it a unique `id`. Put images in `assets/img/`. Then generate its page:

```bash
node tools/build-pages.js
```

Re-run this whenever you add, remove or rename a project, or change a title or summary (those are used in each page's `<title>` and link preview). Other edits to `js/projects.js` show up on the pages right away.

## Files

- `index.html`: home page (`js/main.js`)
- `projects/*.html`: one page per project, generated (`js/project-page.js`)
- `js/projects.js`: all content
- `js/common.js`: shared rendering, theme and image viewer
- `styles.css`: all styles

## Deploy on GitHub Pages

Go to Settings → Pages, choose "Deploy from a branch", and pick the branch and `/ (root)`.
