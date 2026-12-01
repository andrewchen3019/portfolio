# Andrew S. Chen — Engineering Portfolio

A static portfolio site: plain HTML, CSS and JavaScript, with no framework and nothing to install.

## Structure

- **`index.html`** — home page. It links to each portfolio and lists all projects (filterable by portfolio), plus research & experience, education, awards, activities and skills from the resume.
- **`portfolios/<id>.html`** — one page per portfolio:
  - `embedded.html` — Embedded systems
  - `software.html` — Software engineering
  - `ai.html` — AI & machine learning
  - `research.html` — Research

  Each has its own intro, projects, skills and a Summary / Detailed / Deep dive switch (`?detail=summary|detailed|deep`).
- **`projects/<id>.html`** — one page per project. Every project card on the site links here, and the whole card is clickable. Opening a project from a portfolio adds `?from=<portfolio>`, so the back link, "More in …" list and previous/next stay inside that portfolio.

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Editing content

Everything is in `js/projects.js`:

| Object | What it controls |
|---|---|
| `PROFILE` | Name, school, tagline, contact links |
| `TRACKS` | The portfolios: name, intro, hero image (optional), **which projects appear and in what order**, and that portfolio's skills |
| `PROJECTS` | Project content (fields below) |
| `EXPERIENCE`, `EDUCATION`, `AWARDS`, `ACTIVITIES`, `SKILLS` | Home page About and Skills sections |
| `CATEGORIES` | Labels for the filter chips on portfolio pages |

A project can appear in several portfolios: just list its `id` in each track's `projects` array.

Project fields (all optional except `id`, `org`, `title`, `subtitle`, `summary`, `categories`):

| Field | Shown at | Purpose |
|---|---|---|
| `image`, `imageAlt`, `imageFit` | Always | Card/page image. Without one, a generated cover is used. `imageFit: "contain"` suits diagrams and charts. |
| `year`, `status` | Always | Shown next to the title |
| `metrics` | Summary | Key numbers `{ value, label }` |
| `sections` | Detailed | Labeled paragraphs `{ label, text }` |
| `links` | Detailed | `{ label, url }` |
| `signalChain` (+ `signalChainLabel`) | Deep dive | Pipeline/flow stages `{ stage, detail }` |
| `components` | Deep dive | Parts/tech table `{ part, role }` |
| `deepDive` | Deep dive | Longer notes `{ heading, text }`: design decisions, challenges, results, lessons |
| `gallery` | Deep dive | Extra images `{ src, alt, caption }` |
| `video` | Project page | Embed URL (YouTube `/embed/...`) |

### Regenerating pages

Text edits show up immediately. After you **add, remove or rename a project or portfolio**, or change a title/summary/intro (used in each page's `<title>` and link preview), run:

```bash
node tools/build-pages.js
```

It also checks that every portfolio only lists projects that exist.

## Files

- `js/common.js` — shared rendering (cards, covers, sections), theme, image viewer
- `js/home.js`, `js/portfolio-page.js`, `js/project-page.js` — page scripts
- `tools/build-pages.js` — generates `portfolios/` and `projects/`
- `styles.css` — all styles

## Deploy on GitHub Pages

Go to Settings → Pages, choose "Deploy from a branch", and pick the branch and `/ (root)`.
