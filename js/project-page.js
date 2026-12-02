/*
 * A single project's page. The page says which project with
 * <body data-project="id">. "?from=<portfolio id>" scopes the back link,
 * "other projects" and previous/next to that portfolio.
 */
(function () {
  "use strict";

  const F = window.PF;
  const { $, esc, has, url, projectUrl, trackUrl } = F;
  const P = window.PROFILE;
  const cats = window.CATEGORIES;

  const id = document.body.dataset.project;
  const p = F.getProject(id);
  const main = $("#projectPage");

  if (!p) {
    document.title = `Project not found · ${P.name}`;
    main.innerHTML = `<div class="wrap page-missing"><h1>Project not found</h1>
      <p class="muted">That project may have been renamed.</p>
      <a class="btn" href="${esc(url("index.html#all-projects"))}">← All projects</a></div>`;
    return;
  }

  // Which portfolio are we browsing? Only honor ?from= if the project is in it.
  const memberOf = F.tracksFor(p.id);
  const fromId = new URLSearchParams(location.search).get("from");
  const track = memberOf.find((t) => t.id === fromId) || null;
  const list = track ? F.trackProjects(track) : window.PROJECTS;
  const idx = list.findIndex((x) => x.id === p.id);
  const prev = list[(idx + list.length - 1) % list.length];
  const next = list[(idx + 1) % list.length];
  const from = track ? track.id : undefined;

  document.title = `${p.title} · ${P.name}`;

  const back = track
    ? `<a class="back" href="${esc(trackUrl(track.id) + "#" + p.id)}">← ${esc(track.name)} portfolio</a>`
    : `<a class="back" href="${esc(url("index.html#all-projects"))}">← All projects</a>`;

  // No picture or video: skip the media block rather than show an empty cover.
  const media = p.video || p.image
    ? `<div class="page-media">${p.video ? F.videoHTML(p) : F.zoomImageHTML(p)}</div>`
    : "";

  const facts = [
    ["Organization", esc(p.org)],
    p.year ? ["When", esc(p.year)] : null,
    p.status ? ["Status", esc(p.status)] : null,
    ["Focus", p.categories.map((c) => esc(cats[c] || c)).join(", ")],
    ["Stack", p.subtitle.map(esc).join(", ")],
  ].filter(Boolean);

  const portfolios = memberOf.length
    ? `<h2 class="aside-title">In portfolios</h2><div class="pill-row">${memberOf
        .map((t) => `<a class="pill" href="${esc(trackUrl(t.id))}" ${t === track ? 'aria-current="page"' : ""}>${esc(t.short)}</a>`)
        .join("")}</div>`
    : "";

  const others = list
    .filter((o) => o.id !== p.id)
    .map((o) => `<li><a href="${esc(projectUrl(o.id, from))}"><span class="muted small">${esc(o.org)}</span>${esc(o.title)}</a></li>`)
    .join("");

  main.innerHTML = `
    <header class="page-hero">
      <div class="wrap">
        ${back}
        <p class="eyebrow">${esc(p.org)}${p.year ? ` · ${esc(p.year)}` : ""}</p>
        <h1>${esc(p.title)}</h1>
        ${F.subtitleHTML(p)}
      </div>
    </header>

    <div class="wrap page-grid">
      <article class="page-main">
        ${media}
        <p class="summary lead${media ? "" : " lead-first"}">${esc(p.summary)}</p>
        ${F.metricsHTML(p)}
        ${has(p.sections) ? `<section class="page-section"><h2>Overview</h2>${F.sectionsHTML(p)}</section>` : ""}
        ${F.deepAvailable(p) ? `<section class="page-section"><h2>Technical deep dive</h2><div class="deep">${F.deepHTML(p)}</div></section>` : ""}
      </article>

      <aside class="page-aside">
        <div class="aside-card">
          <h2 class="aside-title">At a glance</h2>
          <dl class="facts">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
          ${has(p.links) ? `<h2 class="aside-title">Links</h2>${F.linksHTML(p)}` : ""}
          ${portfolios}
        </div>
        <nav class="aside-card" aria-label="Other projects">
          <h2 class="aside-title">${track ? `More in ${esc(track.short)}` : "Other projects"}</h2>
          <ul class="others">${others}</ul>
        </nav>
      </aside>
    </div>

    <div class="wrap">
      <nav class="pager" aria-label="Previous and next project">
        <a href="${esc(projectUrl(prev.id, from))}"><span class="muted small">← Previous</span>${esc(prev.title)}</a>
        <a href="${esc(projectUrl(next.id, from))}" class="next"><span class="muted small">Next →</span>${esc(next.title)}</a>
      </nav>
    </div>`;
})();
