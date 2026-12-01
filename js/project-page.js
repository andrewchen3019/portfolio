/* A single project's page. The page says which project it is with <body data-project="id">. */
(function () {
  "use strict";

  const F = window.PF;
  const { $, esc, has, url, projectUrl } = F;
  const P = window.PROFILE;
  const projects = window.PROJECTS;
  const cats = window.CATEGORIES;

  const id = document.body.dataset.project || new URLSearchParams(location.search).get("id");
  const idx = projects.findIndex((p) => p.id === id);
  const main = $("#projectPage");

  if (idx < 0) {
    document.title = `Project not found · ${P.name}`;
    main.innerHTML = `<div class="wrap page-missing"><h1>Project not found</h1>
      <p class="muted">That project may have been renamed.</p>
      <a class="btn" href="${esc(url("index.html#projects"))}">← All projects</a></div>`;
    return;
  }

  const p = projects[idx];
  const prev = projects[(idx + projects.length - 1) % projects.length];
  const next = projects[(idx + 1) % projects.length];
  document.title = `${p.title} · ${P.name}`;

  const media = p.video
    ? `<div class="page-media">${F.videoHTML(p)}</div>`
    : `<div class="page-media">${F.imageHTML(p)}</div>`;

  const facts = [
    ["Organization", esc(p.org)],
    p.status ? ["Status", esc(p.status)] : null,
    ["Focus", p.categories.map((c) => esc(cats[c] || c)).join(", ")],
    ["Stack", p.subtitle.map(esc).join(", ")],
  ].filter(Boolean);

  const others = projects
    .filter((o) => o.id !== p.id)
    .map((o) => `<li><a href="${esc(projectUrl(o.id))}"><span class="muted small">${esc(o.org)}</span>${esc(o.title)}</a></li>`)
    .join("");

  main.innerHTML = `
    <header class="page-hero">
      <div class="wrap">
        <a class="back" href="${esc(url("index.html#" + p.id))}">← All projects</a>
        <p class="eyebrow">${String(idx + 1).padStart(2, "0")} / ${esc(p.org)}</p>
        <h1>${esc(p.title)}</h1>
        ${F.subtitleHTML(p)}
      </div>
    </header>

    <div class="wrap page-grid">
      <article class="page-main">
        ${media}
        <p class="summary lead">${esc(p.summary)}</p>
        ${F.metricsHTML(p)}
        ${has(p.sections) ? `<section class="page-section"><h2>Overview</h2>${F.sectionsHTML(p)}</section>` : ""}
        ${F.deepAvailable(p) ? `<section class="page-section"><h2>Technical deep dive</h2><div class="deep">${F.deepHTML(p)}</div></section>` : ""}
      </article>

      <aside class="page-aside">
        <div class="aside-card">
          <h2 class="aside-title">At a glance</h2>
          <dl class="facts">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
          ${has(p.links) ? `<h2 class="aside-title">Links</h2>${F.linksHTML(p)}` : ""}
        </div>
        <nav class="aside-card" aria-label="Other projects">
          <h2 class="aside-title">Other projects</h2>
          <ul class="others">${others}</ul>
        </nav>
      </aside>
    </div>

    <div class="wrap">
      <nav class="pager" aria-label="Previous and next project">
        <a href="${esc(projectUrl(prev.id))}"><span class="muted small">← Previous</span>${esc(prev.title)}</a>
        <a href="${esc(projectUrl(next.id))}" class="next"><span class="muted small">Next →</span>${esc(next.title)}</a>
      </nav>
    </div>`;
})();
