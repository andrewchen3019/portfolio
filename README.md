# Andrew S. Chen — Engineering Portfolio

A static portfolio site: plain HTML, CSS and JavaScript, with no framework and nothing to install.

## Structure

- **`index.html`** — home page. It links to each portfolio and lists all projects (filterable by portfolio), plus research & experience, education, awards, activities and skills from the resume.
- **`portfolios/<id>.html`** — one page per portfolio:
  - `embedded.html` — Embedded systems
  - `software.html` — Software engineering
  - `ai.html` — AI & machine learning
  - `research.html` — Research

  Each has its own intro, a grid of project cards (filterable by category) and skills.
- **`projects/<id>.html`** — one page per project, with all its details. Project cards everywhere show just a picture, title and short description, and the whole card links here. Opening a project from a portfolio adds `?from=<portfolio>`, so the back link, "More in …" list and previous/next stay inside that portfolio.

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

| Field | Shown on | Purpose |
|---|---|---|
| `summary` | Card + page | The short description on the card |
| `image`, `imageAlt`, `imageFit` | Card + page | Picture. Without one, cards get a patterned cover with the organization name. `imageFit: "contain"` suits diagrams and charts. |
| `year`, `status` | Card (year) + page | Shown next to the title |
| `metrics` | Page | Key numbers `{ value, label }` |
| `sections` | Page | Labeled paragraphs `{ label, text }` |
| `links` | Page | `{ label, url }` |
| `signalChain` (+ `signalChainLabel`) | Page | Pipeline/flow stages `{ stage, detail }` |
| `components` | Page | Parts/tech table `{ part, role }` |
| `deepDive` | Page | Longer notes `{ heading, text }`: design decisions, challenges, results, lessons |
| `gallery` | Page | Extra images `{ src, alt, caption }` |
| `video` | Page | Embed URL (YouTube `/embed/...`) |

### Regenerating pages

After you **add, remove or rename a project or portfolio**, or change a title/summary/intro (used in each page's `<title>` and link preview), run:

```bash
node tools/build-pages.js
```

It also checks that every portfolio only lists projects that exist, and stamps every script/stylesheet link (including in `index.html`) with `?v=<hash>`. That way browsers and GitHub Pages load the new version right after a deploy instead of a cached old one. **Re-run it after editing any `.js` or `.css` file**, before you commit.

## Files

- `js/common.js` — shared rendering (cards, covers, sections), theme, image viewer
- `js/home.js`, `js/portfolio-page.js`, `js/project-page.js` — page scripts
- `tools/build-pages.js` — generates `portfolios/` and `projects/`
- `styles.css` — all styles

## Deploy on GitHub Pages

Go to Settings → Pages, choose "Deploy from a branch", and pick the branch and `/ (root)`.
