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
- **Full write-up:** each project opens in a dialog with everything for that project, including embedded video. You can link straight to it: `index.html#project/<id>`, e.g. `#project/lockcube`.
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

To add a project, copy an existing entry in `PROJECTS` and give it a unique `id`. Put images in `assets/img/`.

## Deploy on GitHub Pages

Go to Settings → Pages, choose "Deploy from a branch", and pick the branch and `/ (root)`.
